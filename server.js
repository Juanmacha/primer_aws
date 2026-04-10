const express = require("express");
const cors = require("cors");

const productosRoutes = require("./routes/productos");
const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", authRoutes);


app.use("/api", productosRoutes);

app.get("/", (req, res) => {
  res.send("API tienda funcionando 🚀");
});

app.listen(3000, "0.0.0.0", () => {
  console.log("Servidor en puerto 3000");
});
