const express = require("express");

const app = express();
app.use(express.json());

require("dotenv").config();

//request, response, 
app.get("/api/hello", (req, res) => {
  var nombre = "Pichulin";
  res.send(`Hi mi name is ${nombre}`);
});

//POST
app.post("/api/hello", (req, res) => {
  console.log(req.body);
  res.send("POST request received");
})

app.listen(process.env.PORT, () => {
  console.log(`Server is running in port ${process.env.PORT}`);
});