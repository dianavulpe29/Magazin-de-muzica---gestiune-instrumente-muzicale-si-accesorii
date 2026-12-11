# ZeedoInventory

An inventory management application for music stores, dedicated to managing musical instruments, sound gear, and audio accessories.

## Data model

| Field | Type | Notes |
| :--- | :--- | :--- |
| `name` | text | required, max 100 chars, e.g., product title |
| `inStock` | boolean | toggled from the list, default true |
| `department` | fixed values | `Instrumente cu corzi`, `Clape & Sintetizatoare`, `Accesorii & Audio` |
| `category` | relation | `Chitare`, `Sintetizatoare`, `Audio & Căști` (from week 10) |
| `user` | relation | store manager / operator (from week 11) |

## Stage 2 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S2-R1 | JS file linked, logs on page load | [index.html#L68] | open page, F12 |
| S2-R2 | 3+ items with id, name, state, tag | [produse.js#L8-L27]| read |
| S2-R3 | list, count, search, add, toggle, delete | [produse.js#L30-L92] | console output |
| S2-R4 | add rejects empty name and invalid tag | [produse.js#L54-L68]| last 2 console lines |
| S2-R5 | original array unchanged after add | [produse.js#L111]| console line |
| S2-R6 | README Stage 2 section + AI log | [README.md](README.md), [ai-log/etapa-02.md](ai-log/etapa-02.md) | read |
| S2-R7 | commit "Stage 2" pushed | [Link to Stage 2 commit]| commit history |

Sample data used across all stages:
1. **Fender Player Stratocaster**, active (in stock), `Instrumente cu corzi`
2. **Sintetizator Korg Minilogue XD**, done (out of stock), `Clape & Sintetizatoare`
3. **Căști Audio-Technica ATH-M50x**, active (in stock), `Accesorii & Audio`

## How to run
Open `index.html` in a browser. No build step, no server required.

## AI usage
| Tool | Used for |
| :--- | :--- |
| Gemini | Assistance with HTML5 structure, CSS Grid/Flexbox layouts, theme adaptation, and documentation setup for Stage 1. |

Details per stage: see the `ai-log/` folder.

## Stage 3: Vite and React project
The app now lives in `frontend/`, built with Vite. The data from stage 2 moved into the main component; the list is still printed raw.

## Stage 4 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S4-R1 | 2+ components in src/components/ | [frontend/src/components/](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/tree/main/frontend/src/components) | open folder |
| S4-R2 | card receives data through props | [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx) | read |
| S4-R3 | map + key={id}, no console warnings | [ProdusList.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusList.jsx) | F12, Console |
| S4-R4 | message for empty list | [ProdusList.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusList.jsx) | set array to [] |
| S4-R5 | state changes the card look | [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx) | toggle inStoc flag |
| S4-R6 | README Stage 4 section + AI log | [README.md](README.md), [ai-log/etapa-04.md](ai-log/etapa-04.md) | read |
| S4-R7 | commit "Stage 4" pushed | [Link to commit](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/commits/main) | commit history |

## Stage 5 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S5-R1 | list kept in useState, in App | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | read |
| S5-R2 | toggling changes state and card look | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx) | click a checkbox |
| S5-R3 | delete removes the item | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx) | click Delete |
| S5-R4 | header counter derived, not in state | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | toggle, watch header |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | read |
| S5-R6 | light/dark toggle: state + data-theme on html | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [App.css](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.css) | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log | [README.md](README.md), [ai-log/etapa-05.md](ai-log/etapa-05.md) | F12, Console |
| S5-R8 | commit "Stage 5" pushed | [Link to commit](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/commits/main) | commit history |

## Stage 6: data from a mock API
The list is served by json-server from db.json. The app fetches it on load and shows a loading state and an error state.

# terminal 1 (API server)
cd frontend
npm run api

# terminal 2 (Vite React app)
cd frontend
npm run dev

http://localhost:3001
http://localhost:5173


## Stage 6 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S6-R1 | npm run api starts, route shows JSON | [package.json](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/package.json), [db.json](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/db.json) | open localhost:3001/produse |
| S6-R2 | data no longer in React code | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | read |
| S6-R3 | loading message while waiting | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | -delay 4000 |
| S6-R4 | error message when API is down | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env | [api.js](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/api.js), [.env.example](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/.env.example) | search for fetch |
| S6-R6 | README Stage 6 section + AI log | [README.md](README.md), [ai-log/etapa-06.md](ai-log/etapa-06.md) | read |
| S6-R7 | commit "Stage 6" pushed | [Link to commit](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/commits/main) | commit history |

## Stage 7: form and validation
Products can be added from the page. The form is controlled and validated, and every change (add, toggle, delete) goes to the API before it shows up in the list.


## Stage 7 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S7-R1 | controlled form: value + onChange on every field | [ProdusForm.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusForm.jsx) | read |
| S7-R2 | empty title shows an error, nothing is sent | [ProdusForm.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusForm.jsx) | submit empty, watch Network |
| S7-R3 | added item shows in the list and survives refresh | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [api.js](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/api.js) | add, refresh |
| S7-R4 | toggle and delete survive refresh | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx) | toggle/delete, refresh |
| S7-R5 | button disabled while sending, form cleared only on success | [ProdusForm.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusForm.jsx) | -delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3 | [tw.json](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/tw.json), [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx) | querySelectorAll in the console |
| S7-R7 | README Stage 7 section + AI log | [README.md](README.md), [ai-log/etapa-07.md](ai-log/etapa-07.md) | read |
| S7-R8 | commit "Stage 7" pushed | [Link to commit](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/commits/main) | commit history |

## Stage 8: routing and detail page
Three pages behind React Router: the list, a detail page at `/produse/:id`, and an about page, plus a 404 page. Component styles moved to CSS Modules.


## Stage 8 Verification Checklist

| ID | Requirement | Where (permalink) | How to check |
| :--- | :--- | :--- | :--- |
| S8-R1 | header navigation changes page without reload | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [Layout.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/Layout.jsx) | click links, watch Network |
| S8-R2 | click on an item opens its detail page | [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx), [ProdusDetaliuPage.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/pages/ProdusDetaliuPage.jsx) | click a title |
| S8-R3 | refresh on the detail URL works; missing id shows an error | [ProdusDetaliuPage.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/pages/ProdusDetaliuPage.jsx) | refresh /produse/1, open /produse/999 |
| S8-R4 | unknown URL shows the app 404 page | [App.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/App.jsx), [NotFoundPage.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/pages/NotFoundPage.jsx) | open /ceva |
| S8-R5 | each component has its .module.css; index.css only shared styles | [src/components](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/tree/main/frontend/src/components), [src/pages](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/tree/main/frontend/src/pages), [index.css](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/index.css) | read |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/Layout.jsx), [ProdusCard.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/components/ProdusCard.jsx), [ProdusDetaliuPage.jsx](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/blob/main/frontend/src/pages/ProdusDetaliuPage.jsx) | querySelector in the console |
| S8-R7 | README Stage 8 section + AI log | [README.md](README.md), [ai-log/etapa-08.md](ai-log/etapa-08.md) | read |
| S8-R8 | commit "Stage 8" pushed | [Link to commit](https://github.com/dianavulpe29/Magazin-de-muzica---gestiune-instrumente-muzicale-si-accesorii/commits/main) | commit history |


## Stage 9: own backend
`json-server` is gone. The API is an Express server in `backend/`, with REST routes, server-side validation, and CORS. Data is still kept in memory and resets on restart.

## Stage 10: MariaDB and full CRUD
Migrated persistence from in-memory storage to MariaDB running in Docker Compose, added the relational `categorii` table (brands) linked via foreign key to `produse`, and implemented full CRUD operations (`GET`, `POST`, `PATCH`, `DELETE`) with parameterized SQL queries.

## Stage 11: authentication
Register and login with hashed passwords (bcrypt) and JWT. Every product belongs to a user, and `user_id` always comes from the verified token (`req.user.id`), never from the request body. Demo accounts: `ana@zeedoshop.local` and `bogdan@zeedoshop.local`, password `parola123`.



## How to run
```bash
# terminal 1 (Backend Express, port 3001)
cd backend && npm install && npm run dev

# terminal 2 (Frontend Vite, port 5173)
cd frontend && npm install && npm run dev

## How to run
```bash
cd frontend
npm install
npm run dev

## Status
- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: Components built from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 8: routing and detail page
- [x] Stage 9: own backend with 
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose
Express