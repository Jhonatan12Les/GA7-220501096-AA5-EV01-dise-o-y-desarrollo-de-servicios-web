// IMPORTAR LIBRERIAS
const authRoutes = require("./routes/auth")
const express = require("express"); //framework para crear el servidor 
const mongoose = require("mongoose"); //conexion con mongooDB
const cors = require("cors"); //Permitir conexion con reack
require("dotenv").config(); //leer variables de entorno (.env)

//Crear seridor
const app = express();

//MIDDLEWARES
app.use(cors()); //permite que el frontend se conecte
app.use(express.json()); //permite recibir datos en formato json 
app.use("/api/auth", authRoutes);

//Conexion a mongoDB
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("Conectado a MongoDB"))
.catch(err => console.log("Error MongoDB:", err));

//Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor funcionado correctamente");
});

//Levantar servidor 
app.listen(5000, () => {
    console.log('Servidor corriendo en http://localhost:5000');
});