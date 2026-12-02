const mongoose = require('mongoose')

// Schema del usuario: define la forma de los datos en la colección "usuarios"
const usuarioSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'El email es obligatorio'],
        unique: true,      // no puede haber dos usuarios con el mismo email
        lowercase: true,   // se guarda siempre en minúsculas
        trim: true
    },
    // Aquí se guarda la contraseña ENCRIPTADA con bcrypt, nunca en texto plano
    password: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    },
    // Reto opcional: rol del usuario ("usuario" o "admin")
    rol: {
        type: String,
        enum: ['usuario', 'admin'],
        default: 'usuario'
    }
})

module.exports = mongoose.model('Usuario', usuarioSchema)
