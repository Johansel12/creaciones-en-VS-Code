// Cargar las variables de entorno del archivo .env (MONGODB_URI, PORT, JWT_SECRET)
require('dotenv').config({ quiet: true })

const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3000

// Conexión a MongoDB usando la URI guardada en .env
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch(error => console.error('Error al conectar a MongoDB:', error.message))

// Montar las rutas: cada grupo de rutas vive en su propio archivo
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
