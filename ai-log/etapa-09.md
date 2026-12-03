# Stage 9: AI log

## Tools
- Gemini

## Conversations
- Conversatie web (Construire backend propriu cu Node.js si Express, rute CRUD pentru /produse, validare pe server, configurare CORS si eliminarea json-server din frontend)

## Key requests
### 1. Backend propriu (Node.js si Express)
- Asked: Am solicitat realizarea backend-ului Express in folderul backend/ pentru resursa /produse, conectarea frontend-ului si curatarea pachetului json-server.
- Got: Structura completa backend/ (package.json, app.js, server.js, validation.js, routes/produse.js), actualizarea api.js pentru parsarea erorilor JSON si pasii de curatare pentru frontend.
- Changed or rejected: Adaptat regulile de validare si datele initiale la entitatea produs din Zeedo Shop (titlu, departament, inStoc).

## What I learned / what did not work
Am invatat cum se structureaza un server Express modular cu Router, cum se valideaza datele primite de la client pe server cu coduri HTTP corecte (200, 201, 204, 400, 404), cum functioneaza politica CORS intre porturile 5173 si 3001 si cum se trateaza centralizat erorile.