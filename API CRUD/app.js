const express = require('express')
const app = express()

app.use(express.json())

const productos = [
    {
        id: 1,
        nombre: 'Teclado inalambrico',
        descripcion: 'Teclado 101 teclas idioma ingles',
        precio: 1500.00
    },
    {
        id: 2,
        nombre: 'Mouse inalambrico',
        descripcion: 'Mouse optico inalambrico.',
        precio: 600.00
    },
    {
        id: 3,
        nombre: 'Monitor 23.5 pulgadas full hd',
        descripcion: 'Monitor Full HD panel IPS',
        precio: 6500.00
    }
]

// GET - Listar todos los productos
app.get('/productos', (req, res) => {
    res.json(productos)
})

// GET - Obtener un producto por id
app.get('/productos/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const producto = productos.find(p => p.id === id)

    if (!producto) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    res.json(producto)
})


// ============================================================
// PRÁCTICA 6: Completa los siguientes métodos de la API
// ============================================================

// Función auxiliar: valida los datos que llegan en el body (POST y PUT).
// Devuelve un mensaje de error si algo está mal, o null si todo está correcto.
function validarProducto(nombre, descripcion, precio) {
    // Los tres campos son obligatorios
    if (!nombre || !descripcion || precio === undefined || precio === '') {
        return 'Los campos nombre, descripcion y precio son obligatorios'
    }

    // Para que el precio sea mayor que 0
    const precioNumero = parseFloat(precio)
    if (isNaN(precioNumero) || precioNumero <= 0) {
        return 'El precio debe ser un número mayor que 0'
    }

    return null
}

// POST - Crear un nuevo producto
app.post('/productos', (req, res) => {
    // 1. Tomamos los datos que vienen en el cuerpo de la petición
    const { nombre, descripcion, precio } = req.body

    // Validamos los datos; si hay error respondemos 400 (Bad Request)
    const error = validarProducto(nombre, descripcion, precio)
    if (error) {
        return res.status(400).json({ mensaje: error })
    }

    // Generamos un id que no se repita: el id más alto + 1
    //    (si el arreglo está vacío, empezamos en 1)
    const nuevoId = productos.length > 0
        ? Math.max(...productos.map(p => p.id)) + 1
        : 1

    // Creamos el producto, convirtiendo el precio a número
    const nuevoProducto = {
        id: nuevoId,
        nombre,
        descripcion,
        precio: parseFloat(precio)
    }

    // Lo agregamos al arreglo y respondemos 201 (Created)
    productos.push(nuevoProducto)
    res.status(201).json(nuevoProducto)
})

// PUT - Actualizar un producto existente
app.put('/productos/:id', (req, res) => {
    // Convertimos el id de la URL a número
    const id = parseInt(req.params.id)

    // Buscamos la posición del producto en el arreglo (-1 si no existe)
    const indice = productos.findIndex(p => p.id === id)
    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    // Tomamos y validamos los datos nuevos
    const { nombre, descripcion, precio } = req.body
    const error = validarProducto(nombre, descripcion, precio)
    if (error) {
        return res.status(400).json({ mensaje: error })
    }

    // Reemplazamos el producto conservando el mismo id
    productos[indice] = {
        id,
        nombre,
        descripcion,
        precio: parseFloat(precio)
    }

    // Respondemos 200 (OK) con el producto actualizado
    res.status(200).json(productos[indice])
})

// DELETE - Eliminar un producto
app.delete('/productos/:id', (req, res) => {
    // Convertimos el id de la URL a número
    const id = parseInt(req.params.id)

    // Buscamos la posición del producto (-1 si no existe)
    const indice = productos.findIndex(p => p.id === id)
    if (indice === -1) {
        return res.status(404).json({ mensaje: 'Producto no encontrado' })
    }

    // plice() lo quita del arreglo y devuelve un arreglo con lo eliminado
    const productoEliminado = productos.splice(indice, 1)[0]

    // Respondemos 200 con un mensaje y el producto eliminado
    res.status(200).json({
        mensaje: 'Producto eliminado',
        producto: productoEliminado
    })
})


app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})
