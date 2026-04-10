const AWS = require("aws-sdk");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const dynamo = new AWS.DynamoDB.DocumentClient();
const TABLE = "usuarios";

// REGISTRO
exports.registro = async (req, res) => {
  const { email, password, rol } = req.body;

  try {
    const hashed = await bcrypt.hash(password, 10);

    const user = {
      email,
      password: hashed,
      rol: rol || "cliente"
    };

    await dynamo.put({
      TableName: TABLE,
      Item: user
    }).promise();

    res.json({ message: "Usuario creado" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await dynamo.get({
      TableName: TABLE,
      Key: { email }
    }).promise();

    const user = result.Item;

    if (!user) {
      return res.status(404).json({ error: "Usuario no existe" });
    }

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      return res.status(401).json({ error: "Contraseña incorrecta" });
    }

    const token = jwt.sign(
      { email: user.email, rol: user.rol },
      "secreto123"
    );

    res.json({ token });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
