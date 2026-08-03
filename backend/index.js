// ==========================================
// 1. IMPORTACIÓN DE MÓDULOS Y DEPENDENCIAS
// ==========================================
const express = require('express');
const cors = require('cors');
const { open } = require('sqlite');      // Conector asíncrono para SQLite
const sqlite3 = require('sqlite3');    // Motor nativo de la base de datos
const path = require('path');          // Módulo para construir rutas de archivos del S.O.

// ==========================================
// 2. CONFIGURACIÓN DE LA APLICACIÓN
// ==========================================
const app = express();
const PORT = 3000;
let db; // Variable global para manipular la base de datos en los endpoints

// Middlewares
app.use(cors());           // Permite peticiones desde el frontend (puerto 5500 / Live Server)
app.use(express.json());   // Permite a Express leer cuerpos JSON en req.body

// ==========================================
// 3. RUTAS / ENDPOINTS DE LA API REST (CRUD)
// ==========================================

// ------------------------------------------
// GET /api/tickets -> Listar todos los tickets
// ------------------------------------------
app.get('/api/tickets', async (req, res) => {
    try {
        const tickets = await db.all('SELECT * FROM tickets');
        res.json({
            exito: true,
            data: tickets
        });
    } catch (error) {
        res.status(500).json({ exito: false, error: error.message });
    }
});

// ------------------------------------------
// GET /api/tickets/:id -> Buscar ticket por ID
// ------------------------------------------
app.get('/api/tickets/:id', async (req, res) => {
    try {
        const ticket = await db.get('SELECT * FROM tickets WHERE id = ?', [req.params.id]);
        if (!ticket) {
            return res.status(404).json({ exito: false, mensaje: 'Ticket no encontrado' });
        }
        res.json({ exito: true, data: ticket });
    } catch (error) {
        res.status(500).json({ exito: false, error: error.message });
    }
});

// ------------------------------------------
// POST /api/tickets -> Crear un nuevo ticket
// ------------------------------------------
app.post('/api/tickets', async (req, res) => {
    const { titulo, descripcion, categoria, prioridad, estado } = req.body;
    try {
        const resultado = await db.run(
            `INSERT INTO tickets (titulo, descripcion, categoria, prioridad, estado) VALUES (?, ?, ?, ?, ?)`,
            [
                titulo || 'Sin título',
                descripcion || 'Sin descripción detallada',
                categoria || 'Red',
                prioridad || 'Media',
                estado || 'Abierto'
            ]
        );
        
        // Obtener el registro recién insertado
        const nuevoTicket = await db.get('SELECT * FROM tickets WHERE id = ?', [resultado.lastID]);

        res.status(201).json({
            exito: true,
            mensaje: 'Ticket creado exitosamente',
            data: nuevoTicket
        });
    } catch (error) {
        res.status(500).json({ exito: false, error: error.message });
    }
});

// ------------------------------------------
// PUT /api/tickets/:id -> Actualizar un ticket
// ------------------------------------------
app.put('/api/tickets/:id', async (req, res) => {
    const ticketId = req.params.id;
    const { titulo, descripcion, categoria, prioridad, estado } = req.body;

    try {
        const ticketExistente = await db.get('SELECT * FROM tickets WHERE id = ?', [ticketId]);
        if (!ticketExistente) {
            return res.status(404).json({ exito: false, mensaje: 'Ticket no encontrado' });
        }

        await db.run(
            `UPDATE tickets SET titulo = ?, descripcion = ?, categoria = ?, prioridad = ?, estado = ? WHERE id = ?`,
            [
                titulo || ticketExistente.titulo,
                descripcion || ticketExistente.descripcion,
                categoria || ticketExistente.categoria,
                prioridad || ticketExistente.prioridad,
                estado || ticketExistente.estado,
                ticketId
            ]
        );

        const ticketActualizado = await db.get('SELECT * FROM tickets WHERE id = ?', [ticketId]);

        res.json({
            exito: true,
            mensaje: `Ticket #${ticketId} actualizado correctamente`,
            data: ticketActualizado
        });
    } catch (error) {
        res.status(500).json({ exito: false, error: error.message });
    }
});

// ------------------------------------------
// DELETE /api/tickets/:id -> Eliminar un ticket
// ------------------------------------------
app.delete('/api/tickets/:id', async (req, res) => {
    try {
        const resultado = await db.run('DELETE FROM tickets WHERE id = ?', [req.params.id]);
        if (resultado.changes === 0) {
            return res.status(404).json({ exito: false, mensaje: 'Ticket no encontrado' });
        }
        res.json({ exito: true, mensaje: `Ticket #${req.params.id} eliminado correctamente` });
    } catch (error) {
        res.status(500).json({ exito: false, error: error.message });
    }
});

// ==========================================
// 4. INICIALIZACIÓN DE DB Y SERVIDOR HTTP
// ==========================================
async function startServer() {
    try {
        // Conexión al archivo físico de la base de datos
        db = await open({
            filename: path.join(__dirname, 'database.db'), // __dirname asegura la ruta completa del sistema
            driver: sqlite3.Database
        });

        // Creación automática de la tabla según los requisitos de la guía universitaria
        await db.exec(`
            CREATE TABLE IF NOT EXISTS tickets (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                titulo TEXT NOT NULL,
                descripcion TEXT NOT NULL,
                categoria TEXT NOT NULL,
                prioridad TEXT NOT NULL,
                estado TEXT NOT NULL DEFAULT 'Abierto'
            )
        `);

        console.log(' Base de datos SQLite creada y conectada.');

        // Escucha de conexiones HTTP solo cuando la base de datos está lista
        app.listen(PORT, () => {
            console.log(` Servidor HelpDesk corriendo en http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Error al inicializar la base de datos:', error);
    }
    
}

startServer();