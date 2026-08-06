// =========================================================================
// COMPONENTE PRINCIPAL (APP COMPONENT) - STANDALONE
// Propósito: Gestionar el estado global de la aplicación HelpDesk (listado
//            de tickets, cambio de tema oscuro/claro y operaciones CRUD).
// =========================================================================

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importación de los componentes hijos que integran la interfaz
import { NavegacionComponent } from './components/navegacion/navegacion.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { RegistroIncidentesComponent } from './components/registro-incidentes/registro-incidentes.component';
import { ListadoTicketsComponent } from './components/listado-tickets/listado-tickets.component';

// -------------------------------------------------------------------------
// INTERFAZ DE DATOS
// Define la estructura estricta que debe cumplir cada objeto de tipo Ticket
// -------------------------------------------------------------------------
export interface Ticket {
  id: number;           // Identificador único numérico
  titulo: string;       // Asunto o título breve del problema
  descripcion: string;  // Detalle explicativo de la incidencia
  categoria: string;    // Área afectada (Ej: Redes, Software, Hardware)
  prioridad: string;    // Nivel de urgencia (Alta, Media, Baja)
  estado: string;       // Estado del ciclo de vida (Pendiente, Resuelto)
}

// -------------------------------------------------------------------------
// DECORADOR DEL COMPONENTE
// Configura la metadata del componente raíz de Angular
// -------------------------------------------------------------------------
@Component({
  selector: 'app-root',          // Etiqueta HTML personalizada (<app-root>)
  standalone: true,               // Habilita el esquema Standalone (sin AppModule)
  imports: [                     // Módulos y componentes requeridos en la vista
    CommonModule,
    NavegacionComponent,
    DashboardComponent,
    RegistroIncidentesComponent,
    ListadoTicketsComponent
  ],
  templateUrl: './app.html',      // Rutas a las plantillas de vista y estilos
  styleUrl: './app.css'
})
export class App {
  // Título del proyecto
  title = 'HelpDesk';

  // Control del tema visual de la interfaz (Inicia en verdadero para Modo Oscuro)
  esModoOscuro: boolean = true;

  // Arreglo reactivo para almacenar los tickets en memoria (Inicia vacío)
  tickets: Ticket[] = [];

  // Constructor: Se ejecuta al instanciar el componente
  constructor() {
    // Aplica la clase de tema oscuro al body del documento al cargar
    this.aplicarTema();
  }

  // -----------------------------------------------------------------------
  // MÉTODOS DE INTERFAZ Y TEMA
  // -----------------------------------------------------------------------

  // Alterna el estado del tema entre Claro y Oscuro
  toggleModoOscuro(): void {
    this.esModoOscuro = !this.esModoOscuro;
    this.aplicarTema();
  }

  // Añade o remueve la clase CSS 'dark-mode' directamente en la etiqueta <body>
  aplicarTema(): void {
    if (this.esModoOscuro) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // -----------------------------------------------------------------------
  // MÉTODOS CRUD (GESTIÓN DE INCIDENTES)
  // -----------------------------------------------------------------------

  /**
   * Recibe los datos del formulario (sin ID ni estado) y registra un nuevo ticket.
   * Genera un ID autoincremental de forma secuencial.
   */
  agregarTicket(nuevoTicket: Omit<Ticket, 'id' | 'estado'>): void {
    // Calcula el nuevo ID autoincremental
    const id = this.tickets.length > 0 
      ? Math.max(...this.tickets.map(t => t.id)) + 1 
      : 1;

    // Estructura el objeto completo con estado inicial 'Pendiente'
    const ticketCompleto: Ticket = {
      id,
      ...nuevoTicket,
      estado: 'Pendiente'
    };

    // Agrega el nuevo incidente al arreglo principal
    this.tickets.push(ticketCompleto);
  }

  /**
   * Busca un ticket por su ID y actualiza su estado a 'Resuelto'.
   */
  resolverTicket(id: number): void {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      ticket.estado = 'Resuelto';
    }
  }

  /**
   * Filtra la lista eliminando el ticket cuyo ID coincida con el argumento.
   */
  eliminarTicket(id: number): void {
    this.tickets = this.tickets.filter(t => t.id !== id);
  }
}