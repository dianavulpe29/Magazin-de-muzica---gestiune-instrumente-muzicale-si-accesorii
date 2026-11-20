# Stage 8: AI log

## Tools
- Gemini

## Conversations
- Conversatie web (Configurare React Router cu Layout comun, pagina de detaliu cu useParams, pagina Despre si 404, plus migrarea stilurilor in CSS Modules)

## Key requests
### 1. Navigare si CSS Modules
- Asked: Am solicitat impartirea aplicatiei pe pagini cu React Router si mutarea stilurilor din fisierul global in CSS Modules pentru fiecare componenta si pagina.
- Got: Structura actualizata cu main.jsx, App.jsx, Layout, ProdusePage, ProdusDetaliuPage, DesprePage, NotFoundPage si fisierele .module.css aferente.
- Changed or rejected: Am configurat ruta de detaliu /produse/:id conform resursei din tw.json si am pastrat butonul de comutare a temei in Layout.

## What I learned / what did not work
Am invatat cum functioneaza rutarea client-side cu BrowserRouter, Routes, Route si Outlet, cum se preiau parametrii dinamici din URL folosind useParams() si cum CSS Modules izoleaza clasele CSS la nivel de componenta.