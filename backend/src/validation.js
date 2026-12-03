export const DEPARTAMENTE = [
  "Instrumente cu corzi",
  "Clape & Sintetizatoare",
  "Accesorii & Audio",
];

const TITLU_MAX = 100;

export function valideazaProdus(body, { partial = false } = {}) {
  const erori = [];
  const date = {};

  if (!partial || body.titlu !== undefined) {
    if (typeof body.titlu !== "string" || body.titlu.trim() === "") {
      erori.push("titlu este obligatoriu");
    } else if (body.titlu.trim().length > TITLU_MAX) {
      erori.push(`titlu are maximum ${TITLU_MAX} de caractere`);
    } else {
      date.titlu = body.titlu.trim();
    }
  }

  if (!partial || body.departament !== undefined) {
    const dep = body.departament ?? "Instrumente cu corzi";
    if (!DEPARTAMENTE.includes(dep)) {
      erori.push(`departament trebuie să fie unul din: ${DEPARTAMENTE.join(", ")}`);
    } else {
      date.departament = dep;
    }
  }

  if (body.inStoc !== undefined) {
    if (typeof body.inStoc !== "boolean") {
      erori.push("inStoc trebuie să fie true sau false");
    } else {
      date.inStoc = body.inStoc;
    }
  } else if (!partial) {
    date.inStoc = false;
  }

  return { erori, date };
}

export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}