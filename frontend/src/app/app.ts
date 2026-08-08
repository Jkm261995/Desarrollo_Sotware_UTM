// =========================================================================
// COMPONENTE PRINCIPAL (APP COMPONENT)
// Propósito: Administrar el estado global, integrar componentes y estructurar el modelo.
// =========================================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importación directa de componentes hijos
import { NavegacionComponent } from './components/navegacion/navegacion';
import { DashboardComponent } from './components/dashboard/dashboard';
import { RegistroIncidentesComponent } from './components/registro-incidentes/registro-incidentes';
import { ListadoTicketsComponent } from './components/listado-tickets/listado-tickets';

// Interfaz para la entidad Ticket (modelo compatible con la BD PostgreSQL)
export interface Ticket {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: string;
  estado: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavegacionComponent,
    DashboardComponent,
    RegistroIncidentesComponent,
    ListadoTicketsComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'HelpDesk';
  esModoOscuro: boolean = true;

  // Colección global de datos
  tickets: Ticket[] = [];

  // Ciclo de vida: Inicialización de la vista y aplicación del estilo base
  ngOnInit(): void {
    this.aplicarTema();
  }

  // Cambia la variable de estado del tema
  toggleModoOscuro(): void {
    this.esModoOscuro = !this.esModoOscuro;
    this.aplicarTema();
  }

  // Agrega o remueve la clase CSS 'dark-mode' del elemento <body>
  aplicarTema(): void {
    if (this.esModoOscuro) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // Crea un nuevo registro, calculando el ID numérico correspondiente
  agregarTicket(nuevoTicket: any): void {
    if (!nuevoTicket) return;
    const id = this.tickets.length > 0 ? Math.max(...this.tickets.map(t => t.id)) + 1 : 1;
    const ticketCompleto: Ticket = {
      id,
      titulo: nuevoTicket.titulo || '',
      descripcion: nuevoTicket.descripcion || '',
      categoria: nuevoTicket.categoria || '',
      prioridad: nuevoTicket.prioridad || '',
      estado: 'Pendiente'
    };
    this.tickets.push(ticketCompleto);
  }

  // Actualiza el estado del ticket seleccionado a 'Resuelto'
  resolverTicket(id: number): void {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      ticket.estado = 'Resuelto';
    }
  }

  // Elimina el ticket del arreglo global mediante filtrado
  eliminarTicket(id: number): void {
    this.tickets = this.tickets.filter(t => t.id !== id);
  }
}