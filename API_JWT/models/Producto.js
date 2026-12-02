const mongoose = require('mongoose')

// Schema del producto: define la forma de los datos en la colección "productos"
const productoSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    descripcion: {
        type: String,
        required: [true, 'La descripcion es obligatoria'],
        trim: true
    },
    precio: {
        type: Number,
        required: [true, 'El precio es obligatorio'],
        min: [0, 'El precio no puede ser negativo']
    },
    // Fecha de creación con valor por defecto (reto de la Práctica 7)
    creadoEn: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model('Producto', productoSchema)
