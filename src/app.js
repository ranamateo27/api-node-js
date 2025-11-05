const express = require('express');
const app = express();
const sequelize = require('./config/database');
const productoRoutes = require('./routes/producto.routes');
const categoriaRoutes = require('./routes/categoria.routes');
require('dotenv').config();
app.use(express.json());
app.use(productoRoutes);
app.use(categoriaRoutes);

(
    async () => {
        await sequelize.authenticate();
        console.log('Conexion a la base de datos establecida con exito.');
        await sequelize.sync({ alter: true });
        console.log('Modelos sincronizados con la base de datos.');
        app.listen(process.env.PORT, () => {
            console.log(`Server is running in port ${process.env.PORT}`);
        });
    }
)();