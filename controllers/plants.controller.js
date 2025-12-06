import express from "express";
import { plants } from "../models/plants.model.js";

import { validateAndFilterMiddleware } from "../middlewares/plants.middleware.js";
import { formatScientificName, normalizedText } from "../utils/index.js";

const router = express.Router();

router.get("/", async (req, res) => res.render("plants"));

router.get("/api/plants", async (req, res) => {
  if (req.query.q) {
    return res
      .status(200)
      .json(await plants.findBy(normalizedText(req.query.q)));
  } else {
    return res.status(200).json(await plants.findAll());
  }
});

router.post("/api/plants", validateAndFilterMiddleware, async (req, res) => {
  try {
    const { common_name, scientific_name } = req.body;
    await plants.create({
      common_name: normalizedText(common_name),
      scientific_name: formatScientificName(normalizedText(scientific_name)),
    });
    res.json({ message: "Planta criada com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).send("Erro ao criar planta");
  }
});

router.put("/api/plants/:id", validateAndFilterMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const data = {
      common_name: normalizedText(req.body.common_name),
      scientific_name: formatScientificName(req.body.scientific_name),
    };

    const updated = await plants.update(data, Number(id));

    if (updated === 0) {
      return res.status(404).send("ok");
    }

    res.status(200).json({ plant: updated });
  } catch (error) {
    console.error("Erro ao substituir dados da planta:", error);
    res
      .status(500)
      .json({ message: "Erro ao substituir dados da planta", error: error.message });
  }
});

router.delete("/api/plants/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await plants.remove(id);
    res.status(200).json({ message: "Planta deletada com sucesso!" });
  } catch (error) {
    console.log(error);
    res.status(500).send("Erro ao exlcuir planta");
  }
});

export default router;
