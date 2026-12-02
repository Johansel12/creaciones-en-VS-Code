const express = require('express')
const router = express.Router()

const verificarToken = require('../middlewares/auth')
const { soloAdmin } = require('../middlewares/auth')
const {
    listarProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas públicas: cualquiera puede consultar productos
router.get('/', listarProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: el middleware se ejecuta antes del controlador
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, soloAdmin, eliminarProducto)

module.exports = router
