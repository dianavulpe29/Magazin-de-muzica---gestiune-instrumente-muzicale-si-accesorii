import { Router } from "express";
import { pool } from "../db.js";
import { validareProdus, validareProdusPartial } from "../validation.js";

const router = Router();

// Regula de proprietate: fiecare interogare filtrează după req.user.id,
// adică după id-ul din token, niciodată după un user_id trimis de client.
const SELECT_PRODUS = `
  SELECT p.id, p.titlu, p.departament, p.inStoc, p.categorie_id,
         c.nume AS categorie_nume
  FROM produse p
  LEFT JOIN categorii c ON c.id = p.categorie_id
`;

function serializeazaProdus(row) {
  return {
    id: row.id,
    titlu: row.titlu,
    departament: row.departament,
    inStoc: Boolean(row.inStoc),
    categorie_id: row.categorie_id ?? null,
    categorie: row.categorie_id ? { id: row.categorie_id, nume: row.categorie_nume } : null,
  };
}

// GET /produse
router.get("/", async (req, res) => {
  const { q, categorie_id } = req.query;
  const conditions = ["p.user_id = ?"];
  const params = [req.user.id];

  if (q && q.trim()) {
    conditions.push("(LOWER(p.titlu) LIKE ? OR LOWER(p.departament) LIKE ?)");
    const pattern = `%${q.trim().toLowerCase()}%`;
    params.push(pattern, pattern);
  }

  if (categorie_id) {
    conditions.push("p.categorie_id = ?");
    params.push(Number(categorie_id));
  }

  const whereClause = `WHERE ${conditions.join(" AND ")}`;
  const [rows] = await pool.query(`${SELECT_PRODUS} ${whereClause} ORDER BY p.id DESC`, params);

  res.json(rows.map(serializeazaProdus));
});

// GET /produse/:id
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [rows] = await pool.query(`${SELECT_PRODUS} WHERE p.id = ? AND p.user_id = ?`, [
    id,
    req.user.id,
  ]);

  if (rows.length === 0) {
    return res.status(404).json({ error: "Produsul nu există" });
  }

  res.json(serializeazaProdus(rows[0]));
});

// POST /produse
router.post("/", async (req, res) => {
  const eroare = validareProdus(req.body);
  if (eroare) {
    return res.status(400).json({ error: eroare });
  }

  const titlu = req.body.titlu.trim();
  const departament = req.body.departament;
  const inStoc = req.body.inStoc ?? true;
  const categorieId = req.body.categorie_id ? Number(req.body.categorie_id) : null;

  const [result] = await pool.query(
    "INSERT INTO produse (user_id, titlu, departament, inStoc, categorie_id) VALUES (?, ?, ?, ?, ?)",
    [req.user.id, titlu, departament, inStoc, categorieId]
  );

  const [rows] = await pool.query(`${SELECT_PRODUS} WHERE p.id = ? AND p.user_id = ?`, [
    result.insertId,
    req.user.id,
  ]);
  res.status(201).json(serializeazaProdus(rows[0]));
});

// PATCH /produse/:id
router.patch("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const eroare = validareProdusPartial(req.body);
  if (eroare) {
    return res.status(400).json({ error: eroare });
  }

  const [existing] = await pool.query("SELECT id FROM produse WHERE id = ? AND user_id = ?", [
    id,
    req.user.id,
  ]);
  if (existing.length === 0) {
    return res.status(404).json({ error: "Produsul nu există" });
  }

  const fields = [];
  const values = [];

  if (req.body.titlu !== undefined) {
    fields.push("titlu = ?");
    values.push(req.body.titlu.trim());
  }
  if (req.body.departament !== undefined) {
    fields.push("departament = ?");
    values.push(req.body.departament);
  }
  if (req.body.inStoc !== undefined) {
    fields.push("inStoc = ?");
    values.push(req.body.inStoc);
  }
  if (req.body.categorie_id !== undefined) {
    fields.push("categorie_id = ?");
    values.push(req.body.categorie_id ? Number(req.body.categorie_id) : null);
  }

  values.push(id, req.user.id);
  await pool.query(`UPDATE produse SET ${fields.join(", ")} WHERE id = ? AND user_id = ?`, values);

  const [rows] = await pool.query(`${SELECT_PRODUS} WHERE p.id = ? AND p.user_id = ?`, [
    id,
    req.user.id,
  ]);
  res.json(serializeazaProdus(rows[0]));
});

// DELETE /produse/:id
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const [result] = await pool.query("DELETE FROM produse WHERE id = ? AND user_id = ?", [
    id,
    req.user.id,
  ]);

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: "Produsul nu există" });
  }

  res.status(204).end();
});

export default router;