import { Router } from "express";
import { parseId, valideazaInterventie } from "../validation.js";

const router = Router();

// Etapa 9: datele stau în memorie și se pierd la repornire (Etapa 10 le mută în MariaDB)
let interventii = [
  {
    id: 1,
    titlu: "Segmentare bloc motor și reparație chiuloasă",
    efectuata: true,
    tip: "mecanica",
    sistem: "Motor",
    descriere: "Intervenție asupra blocului motor și a chiuloasei.",
  },
  {
    id: 2,
    titlu: "Instalare cameră marșarier",
    efectuata: false,
    tip: "electronica",
    sistem: "Sistem electric și vizibilitate",
    descriere: "Montarea unei camere pentru vizibilitate în timpul manevrelor de mers înapoi.",
  },
  {
    id: 3,
    titlu: "Schimb ulei cutie DSG",
    efectuata: false,
    tip: "mecanica",
    sistem: "Transmisie",
    descriere: "Operație de mentenanță a cutiei de viteze DSG: schimbarea uleiului.",
  },
];
let nextId = 4;

// Validează :id și găsește elementul, sau răspunde cu 400 / 404
function gasesteIndex(req, res) {
  const id = parseId(req.params.id);
  if (!id) {
    res.status(400).json({ error: "Id invalid" });
    return -1;
  }
  const index = interventii.findIndex((i) => i.id === id);
  if (index === -1) {
    res.status(404).json({ error: "Intervenția nu există" });
  }
  return index;
}

// GET /interventii
router.get("/", (req, res) => {
  res.json(interventii);
});

// GET /interventii/:id
router.get("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  res.json(interventii[index]);
});

// POST /interventii
router.post("/", (req, res) => {
  const { erori, date } = valideazaInterventie(req.body ?? {});
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  const interventie = { id: nextId++, ...date };
  interventii.push(interventie);
  res.status(201).json(interventie);
});

// PATCH /interventii/:id (modificare parțială)
router.patch("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  const { erori, date } = valideazaInterventie(req.body ?? {}, { partial: true });
  if (erori.length > 0) {
    return res.status(400).json({ error: erori.join("; ") });
  }
  interventii[index] = { ...interventii[index], ...date };
  res.json(interventii[index]);
});

// DELETE /interventii/:id
router.delete("/:id", (req, res) => {
  const index = gasesteIndex(req, res);
  if (index === -1) return;
  interventii.splice(index, 1);
  res.status(204).end();
});

export default router;
