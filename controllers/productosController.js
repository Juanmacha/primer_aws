const { s3, dynamo } = require("../config/aws");
const { v4: uuidv4 } = require("uuid");

const BUCKET = "mi-app-archivos-juan";

// Crear producto
exports.crearProducto = async (req, res) => {
  const { nombre, precio } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ error: "No hay imagen" });
  }

  const nombreArchivo = uuidv4() + "_" + file.originalname;

  try {
    // Subir a S3
    await s3.upload({
  Bucket: BUCKET,
  Key: nombreArchivo,
  Body: file.buffer,
  ContentType: file.mimetype,
}).promise();

    // Guardar en DynamoDB
    const producto = {
      id: uuidv4(),
      nombre,
      precio,
      imagen: nombreArchivo,
    };

    await dynamo.put({
      TableName: "productos",
      Item: producto,
    }).promise();

    res.json({ message: "Producto creado", producto });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Listar productos
exports.listarProductos = async (req, res) => {
  try {
    const data = await dynamo.scan({
      TableName: "productos",
    }).promise();

    const productos = data.Items.map(item => {
      const url = `https://${BUCKET}.s3.amazonaws.com/${item.imagen}`;

      return { ...item, url };
    });

    res.json(productos);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
