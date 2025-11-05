const{DataTypes}=require('sequelize');
const sequelize = require('../config/database');
const Producto=sequelize.define('producto',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    precio:{
        type:DataTypes.FLOAT,
        allowNull:false,
    },
    stock:{
        type:DataTypes.INTEGER,
        allowNull:false,
    },
    descripcion:{
        type:DataTypes.STRING,
        allowNull:true,
    }
});
module.exports=Producto;