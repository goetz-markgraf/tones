# Raspberry Pi Setup – Tones

Tones ist eine reine Static-Web-App. Es gibt keinen Backend-Service – nginx serviert die gebauten Dateien direkt.

## Voraussetzungen auf dem Mac

SSH-Key muss auf dem Pi hinterlegt sein:

```bash
ssh-copy-id markgrafen-pi
```

Node.js und npm müssen auf dem Mac installiert sein (für den Build).

## 1. Nginx installieren (einmalig auf dem Pi)

```bash
ssh markgrafen-pi
sudo apt update && sudo apt install -y nginx
```

## 2. Erstmaliges Deployment (auf dem Mac)

```bash
pi/deploy_to_pi.sh --init
```

Dies:
- Baut die App lokal (`npm run build`)
- Kopiert `dist/` auf den Pi nach `/home/<user>/tones/dist/`
- Kopiert und aktiviert die gemeinsame Nginx-Konfiguration aus `../nginx/combined.conf`

## 3. Updates einspielen

Für jedes spätere Update:

```bash
pi/update_pi.sh
```

Dies baut die App neu, kopiert `dist/` und aktualisiert die Nginx-Konfiguration.

## Erreichbarkeit

Nach dem Deployment ist die App erreichbar unter:

```
http://markgrafen-pi/tones/
```

## Nginx-Konfiguration

Die Konfiguration liegt in `../nginx/combined.conf` und wird von allen Pi-Projekten gemeinsam genutzt. Der `/tones`-Block darin serviert die statischen Dateien direkt aus dem `dist/`-Verzeichnis.
