#!/bin/bash
set -e

# Deploy Script: Baut die Tones-App und kopiert dist/ auf den Raspberry Pi
#
# Verwendung:
#   pi/deploy_to_pi.sh          # Build + Deploy
#   pi/deploy_to_pi.sh --init   # Erstmaliges Setup: kopiert auch Nginx-Konfiguration

PI_HOST="markgrafen-pi"
PI_USER="${USER}"
PI_TARGET_DIR="/home/${PI_USER}/tones"
NGINX_CONF_DIR="/home/${PI_USER}/nginx-config"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

INIT_MODE=false
if [ "$1" == "--init" ]; then
    INIT_MODE=true
fi

echo -e "${YELLOW}=== Deploy Tones auf markgrafen-pi ===${NC}"
echo ""

# 1. Lokaler Build
echo -e "${BLUE}[1/2] Baue App...${NC}"
npm run build

# 2. Zielverzeichnis anlegen und dist/ kopieren
echo -e "${BLUE}[2/2] Kopiere dist/ auf den Pi...${NC}"
ssh "${PI_USER}@${PI_HOST}" "mkdir -p ${PI_TARGET_DIR}"
rsync -avz --delete \
    --exclude='.DS_Store' \
    dist/ "${PI_USER}@${PI_HOST}:${PI_TARGET_DIR}/dist/"

# Leserechte für nginx (www-data) sicherstellen
ssh "${PI_USER}@${PI_HOST}" "chmod o+x /home/${PI_USER} && chmod -R o+rX ${PI_TARGET_DIR}/dist/"

# Beim ersten Mal: Nginx-Konfiguration einrichten
if [ "$INIT_MODE" == "true" ]; then
    echo ""
    echo -e "${BLUE}Erstmaliges Setup: Kopiere und aktiviere Nginx-Konfiguration...${NC}"
    ssh "${PI_USER}@${PI_HOST}" "mkdir -p ${NGINX_CONF_DIR}"
    scp "../nginx/combined.conf" "${PI_USER}@${PI_HOST}:${NGINX_CONF_DIR}/"
    ssh "${PI_USER}@${PI_HOST}" \
        "sudo cp ${NGINX_CONF_DIR}/combined.conf /etc/nginx/sites-available/combined && \
         sudo ln -sf /etc/nginx/sites-available/combined /etc/nginx/sites-enabled/combined && \
         sudo rm -f /etc/nginx/sites-enabled/default && \
         sudo nginx -t && sudo systemctl reload nginx"
    echo -e "${GREEN}Nginx-Konfiguration aktiviert.${NC}"
fi

echo ""
echo -e "${GREEN}=== Deploy abgeschlossen ===${NC}"
echo "Die App ist erreichbar unter: http://markgrafen-pi/tones/"
