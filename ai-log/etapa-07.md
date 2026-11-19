# Stage 7: AI log

## Tools
- Gemini

## Conversations
- Conversatie web (Implementare formular controlat ProdusForm cu validare, extindere api.js cu POST/PATCH/DELETE, persistenta modificarilor pe server si adaugare tw.json + data-testid)

## Key requests
### 1. Formular si validare + persistenta CRUD
- Asked: Am solicitat realizarea etapei 7 pentru Zeedo Shop: componenta ProdusForm, extinderea api.js, actualizarea App.jsx si configurarea fisierului tw.json cu data-testid.
- Got: Codul complet pentru ProdusForm.jsx, api.js, App.jsx, ProdusCard.jsx, ProdusList.jsx, stilurile CSS si fisierul tw.json.
- Changed or rejected: Adaptat campurile la tema magazinului de muzica (titlu, departament, inStoc) si configurat tw.json pentru resursa produse.

## What I learned / what did not work
Am invatat cum functioneaza un formular controlat in React cu e.preventDefault(), cum se trimit cereri POST, PATCH si DELETE catre un REST API inainte de actualizarea state-ului local, cum se previne dublul submit prin dezactivarea butonului si rolul atributelor data-testid pentru testarea automata.