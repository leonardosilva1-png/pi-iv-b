import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import plantsController from "./controllers/plants.controller.js";

const PORT = 3000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extendend: true }));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/styles", express.static("styles"));

app.use(plantsController);

app.listen(PORT, console.log(`API na porta ${PORT}`));
