#!/bin/bash
set -e

# Update Script: Baut und deployed die Tones-App auf den Raspberry Pi
#
# Verwendung:
#   pi/update_pi.sh

PI_HOST="markgrafen-pi"
PI_USER="${USER}"
NGINX_CONF_DIR="/home/${PI_USER}/nginx-config"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${YELLOW}=== Tones Update ===${NC}"
echo ""

# 1. Build + Deploy
echo -e "${BLUE}[1/2] Build und Deploy...${NC}"
pi/deploy_to_pi.sh

# 2. Nginx-Konfiguration aktualisieren
echo ""
echo -e "${BLUE}[2/2] Aktualisiere Nginx-Konfiguration...${NC}"
scp "../nginx/combined.conf" "${PI_USER}@${PI_HOST}:${NGINX_CONF_DIR}/"
ssh "${PI_USER}@${PI_HOST}" \
    "sudo cp ${NGINX_CONF_DIR}/combined.conf /etc/nginx/sites-available/combined && \
     sudo ln -sf /etc/nginx/sites-available/combined /etc/nginx/sites-enabled/combined && \
     sudo rm -f /etc/nginx/sites-enabled/default && \
     sudo nginx -t && sudo systemctl reload nginx"

echo ""
echo -e "${GREEN}=== Update abgeschlossen ===${NC}"
echo "Die App ist erreichbar unter: http://markgrafen-pi/tones/"
