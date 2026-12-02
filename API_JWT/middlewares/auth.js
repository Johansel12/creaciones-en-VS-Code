const jwt = require('jsonwebtoken')

// Middleware: verifica que la petición traiga un token JWT válido
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization

    // El encabezado debe existir y tener el formato "Bearer <token>"
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Acceso denegado: falta el token' })
    }

    // Extraer el token (lo que va después de "Bearer ")
    const token = encabezado.split(' ')[1]

    try {
        // Verificar la firma y la expiración del token
        const datosToken = jwt.verify(token, process.env.JWT_SECRET)

        // Guardar los datos del usuario para que los use el controlador
        req.usuario = datosToken
        next()
    } catch (error) {
        return res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

// Reto opcional: solo deja pasar a usuarios con rol "admin"
// Se usa DESPUÉS de verificarToken, porque necesita req.usuario
const soloAdmin = (req, res, next) => {
    if (req.usuario.rol !== 'admin') {
        return res.status(403).json({ mensaje: 'Acceso prohibido: solo un administrador puede realizar esta accion' })
    }
    next()
}

module.exports = verificarToken
module.exports.soloAdmin = soloAdmin
