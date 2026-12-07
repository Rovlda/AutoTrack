// Validare pe server: datele de la client nu sunt niciodată de încredere.
// Valorile fixe trebuie să fie identice cu cele din frontend/src/constants.js.
export const TIPURI = ["mecanica", "electronica", "estetica"];
const TITLU_MAX = 100;
const SISTEM_MAX = 100;
const DESCRIERE_MAX = 500;

// Câmp text opțional: lipsă, null sau text gol înseamnă „fără valoare”.
function textOptional(body, camp, max, erori, date) {
  const valoare = body[camp] ?? null;
  if (valoare === null) {
    date[camp] = null;
  } else if (typeof valoare !== "string") {
    erori.push(`${camp} trebuie să fie text sau null`);
  } else if (valoare.trim().length > max) {
    erori.push(`${camp} are maximum ${max} de caractere`);
  } else {
    date[camp] = valoare.trim() || null;
  }
}

// partial = true pentru PATCH (se verifică doar câmpurile trimise)
export function valideazaInterventie(body, { partial = false } = {}) {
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

  if (!partial || body.tip !== undefined) {
    const tip = body.tip ?? "mecanica";
    if (!TIPURI.includes(tip)) {
      erori.push(`tip trebuie să fie una din: ${TIPURI.join(", ")}`);
    } else {
      date.tip = tip;
    }
  }

  if (body.efectuata !== undefined) {
    if (typeof body.efectuata !== "boolean") {
      erori.push("efectuata trebuie să fie true sau false");
    } else {
      date.efectuata = body.efectuata;
    }
  } else if (!partial) {
    date.efectuata = false;
  }

  // Câmpurile opționale din Etapa 8, afișate pe pagina de detaliu
  if (!partial || body.sistem !== undefined) {
    textOptional(body, "sistem", SISTEM_MAX, erori, date);
  }
  if (!partial || body.descriere !== undefined) {
    textOptional(body, "descriere", DESCRIERE_MAX, erori, date);
  }

  return { erori, date };
}

// Id-urile din adresă vin ca text; se acceptă doar numere întregi pozitive
export function parseId(value) {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}
