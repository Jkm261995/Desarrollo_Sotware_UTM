// =========================================================================
// COMPONENTE DASHBOARD (DASHBOARD COMPONENT)
// Explicación para el video: Encargado de calcular métricas en tiempo real.
// Recibe los datos del componente padre y genera los totales de forma reactiva.
// =========================================================================

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../app';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  // Decorador @Input: Recibe el arreglo de tickets en tiempo real desde el componente App
  @Input() tickets: Ticket[] = [];

  // =========================================================================
  // GETTERS PARA LA PLANTILLA HTML
  // Explicación: Los getters recalculan su valor automáticamente cada vez que 
  // el arreglo 'tickets' sufre una modificación (crear, resolver o eliminar).
  // =========================================================================

  // Muestra el total global de incidentes registrados en el sistema
  get total(): number {
    return this.tickets.length;
  }

  // Filtra y retorna los tickets cuyo estado sea 'Pendiente' o 'Abierto'
  get pendientes(): number {
    return this.tickets.filter(t => t.estado === 'Pendiente' || t.estado === 'Abierto').length;
  }

  // Filtra y retorna los tickets que ya fueron resueltos por el técnico
  get resueltos(): number {
    return this.tickets.filter(t => t.estado === 'Resuelto').length;
  }

  // Métodos alias de respaldo en caso de que alguna plantilla los requiera
  get totalTickets(): number {
    return this.total;
  }

  get ticketsPendientes(): number {
    return this.pendientes;
  }

  get ticketsResueltos(): number {
    return this.resueltos;
  }
}