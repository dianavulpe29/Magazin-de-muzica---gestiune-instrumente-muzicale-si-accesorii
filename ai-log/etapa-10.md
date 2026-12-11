# Jurnal AI — Etapa 10: Bază de date MariaDB și CRUD complet

## Obiectivul etapei
Migrarea persistenței datelor din memoria aplicației într-o bază de date relațională **MariaDB** rulată prin Docker Compose, adăugarea unei a doua tabele relaționale (`categorii` — branduri de instrumente/echipamente audio) și implementarea operațiilor CRUD complete (`GET`, `POST`, `PATCH`, `DELETE`) în backend și frontend.

## Prompturi folosite și rezumatul interacțiunilor
1. **Configurare MariaDB și Docker Compose (`database/schema.sql`, `docker-compose.yml`):**
   - Am creat schema relațională cu tabelele `categorii` și `produse`, legate prin cheie străină (`categorie_id` cu `ON DELETE SET NULL`), plus datele inițiale de pornire.
   - Am configurat conexiunea la MariaDB în `backend/src/db.js` folosind `mysql2/promise` și variabilele de mediu din `.env`.
2. **Backend CRUD complet și interogări parametrizate (`backend/src/routes/`):**
   - Am creat ruta `GET /categorii` în `backend/src/routes/categorii.js`.
   - Am actualizat `backend/src/routes/produse.js` să folosească `LEFT JOIN categorii`, interogări SQL parametrizate (`?`) pentru prevenirea SQL Injection, filtrare după denumire și categorie, și modificare parțială (`PATCH /produse/:id`).
3. **Actualizare Frontend (`frontend/src/`):**
   - Am adăugat `fetchCategorii()` și `updateProdus()` în `frontend/src/api.js`.
   - Am adăugat selectorul de **Brand / Categorie** în `ProdusForm.jsx`, filtrul după brand în `ProdusePage.jsx`, afișarea brandului pe carduri în `ProdusCard.jsx` și formularul de editare completă în `ProdusDetaliuPage.jsx`.

## Ce am verificat și corectat manual
- Am resetat volumul Docker (`docker compose down -v` și `docker compose up -d`) pentru ca scriptul `database/schema.sql` să inițializeze tabelele la prima pornire.
- Am verificat în `ProdusForm.jsx` și în fișierele `.module.css` să nu existe cod duplicat și să se păstreze toate clasele de stilizare pentru carduri și formulare.
- Am testat în browser adăugarea unui produs cu brand, filtrarea, editarea pe pagina de detaliu și reîncărcarea paginii (`F5`), confirmând că datele rămân salvate în MariaDB.