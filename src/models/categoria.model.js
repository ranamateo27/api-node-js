const{DataTypes}=require('sequelize');
const sequelize = require('../config/database');
const Categoria=sequelize.define('categoria',{
    id:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true,
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false,
    },
    descripcion:{
        type:DataTypes.STRING,
        allowNull:true,
    }
});

module.exports=Categoria;
