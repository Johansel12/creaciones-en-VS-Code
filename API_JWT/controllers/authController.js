const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// Función auxiliar: devuelve los datos públicos del usuario (SIN la contraseña)
function datosPublicos(usuario) {
    return {
        _id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
    }
}

// POST /auth/registro - Registrar un usuario nuevo
const registrar = async (req, res) => {
    try {
        const { nombre, email, password, rol } = req.body

        // Validar que vengan los tres campos obligatorios
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Revisar si ya existe un usuario con ese email
        const usuarioExistente = await Usuario.findOne({ email: email.toLowerCase() })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario registrado con ese email' })
        }

        // Encriptar la contraseña antes de guardarla (10 = rondas de encriptación)
        const passwordEncriptada = await bcrypt.hash(password, 10)

        // Reto opcional: solo se acepta "admin"; cualquier otro valor queda como "usuario"
        const rolAsignado = rol === 'admin' ? 'admin' : 'usuario'

        const usuarioNuevo = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada,
            rol: rolAsignado
        })

        // Responder sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: datosPublicos(usuarioNuevo)
        })
    } catch (error) {
        // Código 11000 = email duplicado detectado por el índice único de MongoDB
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario registrado con ese email' })
        }
        res.status(400).json({ mensaje: error.message })
    }
}

// POST /auth/login - Iniciar sesión y recibir el token
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Buscar el usuario y comparar la contraseña con la encriptada
        const usuario = await Usuario.findOne({ email: email.toLowerCase() })
        const passwordCorrecta = usuario ? await bcrypt.compare(password, usuario.password) : false

        // Mismo mensaje en ambos casos para no revelar si el correo está registrado
        if (!usuario || !passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar el token con el id y el rol del usuario; expira en 1 hora
        const token = jwt.sign(
            { id: usuario._id, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: datosPublicos(usuario)
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = { registrar, login }
