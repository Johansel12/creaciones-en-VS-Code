# API REST de productos — Práctica 6

API hecha con **Node.js + Express** que maneja un listado de productos guardado en memoria (un arreglo).

**Estudiante:** Johansel Beltre de León — 2025-1877
**Materia:** Programación Web (Full Stack), ITLA

## Cómo ejecutarla

```bash
npm install     # instala express
npm run dev     # inicia el servidor y lo reinicia al guardar cambios
# o
npm start
```

El servidor queda en `http://localhost:3000`.

## Rutas

| Método | Ruta              | Qué hace                         | Respuestas      |
|--------|-------------------|----------------------------------|-----------------|
| GET    | `/productos`      | Lista todos los productos        | 200             |
| GET    | `/productos/:id`  | Obtiene un producto por id       | 200, 404        |
| POST   | `/productos`      | Crea un producto nuevo           | 201, 400        |
| PUT    | `/productos/:id`  | Actualiza un producto completo   | 200, 400, 404   |
| DELETE | `/productos/:id`  | Elimina un producto              | 200, 404        |

### Cuerpo (JSON) para POST y PUT

```json
{
  "nombre": "Audífonos Bluetooth",
  "descripcion": "Audífonos inalámbricos con micrófono",
  "precio": 2200
}
```

Los tres campos son obligatorios y el precio debe ser un número mayor que 0.
