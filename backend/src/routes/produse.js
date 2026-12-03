import { Router } from "express";
import { parseId, valideazaProdus } from "../validation.js";

const router = Router();

let produse = [
  {
    id: 1,
    titlu: "Fender Player Stratocaster",
    inStoc: true,
    departament: "Instrumente cu corzi",
  },
  {
    id: 2,
    titlu: "Sintetizator Korg Minilogue XD",
    inStoc: false,
    departament: "Clape & Sintetizatoare",
  },
  {
    id: 3,
    titlu: "Căști Audio-Technica ATH-M50x",
    inStoc: true,
    departament: "Accesorii & Audio",
  },
];

let nextId = 4;

function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }

  const index = produse.findIndex((p) => p.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Produsul nu există" });
    return -1;
  }

  return index;
}

// GET /produse
router.get("/", (req, res) => {
  res.json(produse);
});

// GET /produse/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(produse[index]);
});

// POST /produse
router.post("/", (req, res) => {
  const { erori, date } = valideazaProdus(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  const produs = { id: nextId++, ...date };
  produse.push(produs);
  res.status(201).json(produs);
});

// PATCH /produse/:id
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  const { erori, date } = valideazaProdus(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }

  produse[index] = { ...produse[index], ...date };
  res.json(produse[index]);
});

// DELETE /produse/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;

  produse.splice(index, 1);
  res.status(204).end();
});

export default router;