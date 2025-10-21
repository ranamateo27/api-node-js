const express = require("express");

const app = express();
app.use(express.json());

require("dotenv").config();

//request, response
app.get("/api/hello", (req, res) => {
  var nombre = "Pichulin";
  res.status(200).json({ mensaje: `Hola mi nombre es ${nombre}, bienvenido a mi API REST` })
})

//POST
app.post("/api/hello", (req, res) => {
  const{nombre, apellidos} = req.body;
  console.log(nombre, apellidos)
  res.status(201).json({mensaje: 'se recibio correctamente'})
})

app.post("/api/producto", (req, res) => {
  const{nombre, precio} = req.body;
  console.log(nombre, precio)
  res.status(201).json({mensaje: 'se recibio correctamente el producto'})
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running in port ${process.env.PORT}`);
});