const Producto = require('../models/Producto')

// Función auxiliar: revisa que vengan los tres campos obligatorios
function faltanCampos(body) {
    const { nombre, descripcion, precio } = body
    return !nombre || !descripcion || precio === undefined || precio === ''
}

// GET /productos - Listar todos los productos (del más reciente al más antiguo)
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find().sort({ creadoEn: -1 })
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

// GET /productos/:id - Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }
        res.json(producto)
    } catch (error) {
        // Si el id no tiene formato de ObjectId, Mongoose lanza un error
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

// POST /productos - Crear un nuevo producto (requiere token)
const crearProducto = async (req, res) => {
    try {
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        const { nombre, descripcion, precio } = req.body
        const productoNuevo = await Producto.create({ nombre, descripcion, precio })

        res.status(201).json(productoNuevo)
    } catch (error) {
        // Errores de validación del schema (por ejemplo, precio negativo)
        res.status(400).json({ mensaje: error.message })
    }
}

// PUT /productos/:id - Actualizar un producto (requiere token)
const actualizarProducto = async (req, res) => {
    try {
        if (faltanCampos(req.body)) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        const { nombre, descripcion, precio } = req.body
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true } // devolver el producto ya actualizado y validar los datos
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        res.status(400).json({ mensaje: error.message })
    }
}

// DELETE /productos/:id - Eliminar un producto (requiere token de admin)
const eliminarProducto = async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
}

module.exports = {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
