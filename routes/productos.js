const express = require("express");
const multer = require("multer");
const router = express.Router();
const { verificarToken, soloAdmin } = require("../middleware/auth");

const upload = multer();

const {
  crearProducto,
  listarProductos
} = require("../controllers/productosController");


router.post("/productos", verificarToken, soloAdmin, upload.single("imagen"), crearProducto);

router.get("/productos", listarProductos);

module.exports = router;
