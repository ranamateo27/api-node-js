const Producto = require('../models/producto.model');
exports.crearProducto = async (req, res) => {
    try {
        const { nombre, precio, stock, descripcion} = req.body;
        const nuevoProducto = await Producto.create({ nombre, precio, stock, descripcion });
        res.status(201).json(nuevoProducto);
    } catch (error) {
        console.error('Error al crear el producto:', error);
        res.status(500).json({ mensaje: 'Error al crear el producto' });
    }
};
exports.obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.findAll();
        res.status(200).json(productos);
    } catch (error) {
        console.error('Error al obtener los productos:', error);
        res.status(500).json({ mensaje: 'Error al obtener los productos' });
    }
};