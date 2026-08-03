const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware para entender datos en formato JSON
app.use(cors()); // <--- 2. Permitir peticiones desde el frontend
app.use(cors());
app.use(express.json());

// Base de datos simulada en memoria
let tickets = [
  { id: 1, titulo: 'Pantalla azul en PC', estado: 'Pendiente', prioridad: 'Alta' },
  { id: 2, titulo: 'Fallo de conexión a red', estado: 'En proceso', prioridad: 'Media' }
];

// Ruta 1: Obtener todos los tickets (GET)
app.get('/api/tickets', (req, res) => {
  res.json({
    exito: true,
    data: tickets
  });
});

// Ruta 2: Crear un nuevo ticket (POST)
app.post('/api/tickets', (req, res) => {
  const { titulo, prioridad } = req.body;
  
  const nuevoTicket = {
    id: tickets.length + 1,
    titulo: titulo || 'Sin título',
    estado: 'Pendiente',
    prioridad: prioridad || 'Baja'
  };

  tickets.push(nuevoTicket);
  res.status(201).json({
    exito: true,
    mensaje: 'Ticket creado exitosamente',
    data: nuevoTicket
  });
});

// Ruta 3: Actualizar el estado de un ticket por ID (PUT)
app.put('/api/tickets/:id', (req, res) => {
  const ticketId = parseInt(req.params.id);
  const { estado } = req.body;

  const ticket = tickets.find(t => t.id === ticketId);

  if (!ticket) {
    return res.status(404).json({
      exito: false,
      mensaje: 'Ticket no encontrado'
    });
  }

  if (estado) {
    ticket.estado = estado;
  }

  res.json({
    exito: true,
    mensaje: `Estado del ticket #${ticketId} actualizado a "${ticket.estado}"`,
    data: ticket
  });
});








app.listen(PORT, () => {
  console.log(`Servidor HelpDesk corriendo en http://localhost:${PORT}`);


});