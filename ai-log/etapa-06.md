# Stage 6: AI log

## Tools
- Gemini

## Conversations
- Conversatie web (Migrarea datelor locale la un API REST simulat cu json-server, utilizarea useEffect cu ignore pattern, gestionarea starilor de loading si error)

## Key requests
### 1. Date de la un API (useEffect)
- Asked: Am solicitat adaugarea json-server, crearea api.js, incarcarea datelor prin useEffect in App.jsx si afisarea starilor de incarcare si eroare.
- Got: Structura db.json, api.js cu fetch, actualizarea App.jsx cu useState si useEffect, plus stilurile pentru loading si error.
- Changed or rejected: Adaptat resursa API-ului la produsele Zeedo Shop (ruta /produse).

## What I learned / what did not work
Am invatat cum functioneaza useEffect la montare cu lista de dependente goala, cum se curata efectul cu variabila ignore pentru a evita race conditions si cum se gestioneaza cele trei stari ale incarcarii de date (loading, succes, eroare).