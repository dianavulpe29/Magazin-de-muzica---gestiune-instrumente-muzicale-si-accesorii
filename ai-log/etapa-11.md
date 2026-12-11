# Jurnal AI — Etapa 11: Autentificare (JWT)

## Obiectivul etapei
Implementarea înregistrării, autentificării și ieșirii din cont folosind parole salvate exclusiv ca hash bcrypt și token-uri JWT, protejarea rutelor din backend cu middleware și izolarea datelor astfel încât fiecare utilizator să vadă și să modifice doar propriile produse (`user_id` preluat exclusiv din token).

## Prompturi folosite și rezumatul interacțiunilor
1. **Configurare backend și baza de date (`users` + JWT):**
   - Am generat un `JWT_SECRET` aleator și am adăugat validarea la pornire în `backend/src/server.js`.
   - Am actualizat `database/schema.sql` cu tabela `users`, relația `user_id` pe tabela `produse` și cei doi utilizatori demo (`ana@zeedoshop.local` și `bogdan@zeedoshop.local`, parola `parola123`).
2. **Rute de autentificare și middleware JWT:**
   - Am creat `backend/src/middleware/auth.js` (`requireAuth`) pentru verificarea antetului `Authorization: Bearer <token>`.
   - Am creat `backend/src/routes/auth.js` cu rutele `POST /auth/register`, `POST /auth/login` și `GET /auth/me`.
   - Am actualizat `backend/src/routes/produse.js` astfel încât toate interogările SQL (`GET`, `POST`, `PATCH`, `DELETE`) să filtreze după `req.user.id`.
3. **Autentificare și rute private în frontend (React):**
   - Am actualizat `frontend/src/api.js` pentru salvarea token-ului în `localStorage`, trimiterea automată în antet și deconectarea la răspuns `401`.
   - Am creat `AuthContext.jsx`, `ProtectedRoute.jsx`, `LoginPage.jsx` și `RegisterPage.jsx` și am actualizat `App.jsx` și `Layout.jsx`.

## Ce am verificat și corectat manual
- Am verificat că serverul refuză pornirea dacă `JWT_SECRET` lipsește sau are sub 32 de caractere.
- Am testat în browser și cu `curl` că parola este salvată în MariaDB doar ca hash `$2b$10$...`, că ruta `/produse` fără token răspunde `401`, iar încercarea unui utilizator de a accesa produsul altui utilizator răspunde `404`.
- Am verificat că reîncărcarea paginii (`F5`) păstrează sesiunea prin `/auth/me`, iar butonul `Ieșire` șterge token-ul și redirecționează la `/login`.