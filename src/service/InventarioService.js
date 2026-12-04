import { Router } from "express";

const inventarioRouter = Router();
const inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

const TIPOS_VALIDOS = ["ARMA", "ARMADURA", "CONSUMIBLE"];
let siguienteId = Math.max(0, ...inventario.map(o => o.id)) + 1;
const parsearId = (valor) => {
    if (!/^\d+$/.test(valor)) return null;
    const id = Number(valor);
    return id > 0 ? id : null;
};
inventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body || {};

    if (nombre === undefined || nombre === null) {
        return res.status(400).json({ error: "El nombre es requerido" });
    }
    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({ error: "El nombre debe ser un texto no vacío" });
    }

    if (tipo === undefined || tipo === null) {
        return res.status(400).json({ error: "El tipo es requerido" });
    }
    if (!TIPOS_VALIDOS.includes(tipo)) {
        return res.status(400).json({ error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE" });
    }

    if (cantidad === undefined || cantidad === null) {
        return res.status(400).json({ error: "La cantidad es requerida" });
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser un número entero mayor a cero" });
    }

    if (valor === undefined || valor === null) {
        return res.status(400).json({ error: "El valor es requerido" });
    }
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
        return res.status(400).json({ error: "El valor debe ser un número y no puede ser negativo" });
    }

    const nuevoObjeto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        tipo,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);
    res.status(201).json(nuevoObjeto);
});
inventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});
inventarioRouter.patch("/:id/usar", (req, res) => {
    const id = parsearId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "El id debe ser un número entero positivo" });
    }

    const indice = inventario.findIndex(objeto => objeto.id === id);
    if (indice === -1) {
        return res.status(404).json({ error: "Objeto no encontrado" });
    }

    const objeto = inventario[indice];

    if (objeto.cantidad <= 0) {
        return res.status(400).json({ error: "No se puede usar un objeto con cantidad cero" });
    }

    objeto.cantidad--;

    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.status(200).json({
            mensaje: "Se usó la última unidad, el objeto fue eliminado del inventario",
            objeto
        });
    }

    res.status(200).json({ mensaje: "Objeto usado", objeto });
});

export default inventarioRouter;