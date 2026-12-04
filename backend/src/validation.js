export const DEPARTAMENTE_PERMISA = [
  "Instrumente cu corzi",
  "Clape și piane",
  "Tobe și percuție",
  "Audio și studio",
];

export function validareProdus(body) {
  const { titlu, departament, inStoc, categorie_id } = body ?? {};

  if (typeof titlu !== "string" || titlu.trim().length < 2) {
    return "Denumirea trebuie să conțină cel puțin 2 caractere.";
  }

  if (titlu.trim().length > 100) {
    return "Denumirea nu poate depăși 100 de caractere.";
  }

  if (!DEPARTAMENTE_PERMISA.includes(departament)) {
    return "Departamentul selectat nu este valid.";
  }

  if (inStoc !== undefined && typeof inStoc !== "boolean") {
    return "Câmpul inStoc trebuie să fie boolean.";
  }

  if (categorie_id !== undefined && categorie_id !== null && !Number.isInteger(Number(categorie_id))) {
    return "Categoria selectată nu este validă.";
  }

  return null;
}

export function validareProdusPartial(body) {
  if (!body || typeof body !== "object" || Object.keys(body).length === 0) {
    return "Corpul cererii nu poate fi gol.";
  }

  if (body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim().length < 2) {
      return "Denumirea trebuie să conțină cel puțin 2 caractere.";
    }
    if (body.titlu.trim().length > 100) {
      return "Denumirea nu poate depăși 100 de caractere.";
    }
  }

  if (body.departament !== undefined && !DEPARTAMENTE_PERMISA.includes(body.departament)) {
    return "Departamentul selectat nu este valid.";
  }

  if (body.inStoc !== undefined && typeof body.inStoc !== "boolean") {
    return "Câmpul inStoc trebuie să fie boolean.";
  }

  if (body.categorie_id !== undefined && body.categorie_id !== null && !Number.isInteger(Number(body.categorie_id))) {
    return "Categoria selectată nu este validă.";
  }

  return null;
}