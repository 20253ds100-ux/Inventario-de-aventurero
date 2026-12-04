import express from "express";
import cors from "cors";
import inventarioRouter from "./service/InventarioService.js";

const app = express();

app.use(cors());
app.use(express.json());

// Ruta base para verificar que el servidor responde
app.get("/", (req, res) => {
    res.send("API del inventario del aventurero funcionando");
});

// Todos los servicios de inventario cuelgan de /inventario
app.use("/inventario", inventarioRouter);

export default app;