// =========================================================================
// COMPONENTE DASHBOARD
// Propósito: Calcular y renderizar las métricas generales de las incidencias.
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
  // Arreglo de tickets enviado desde el componente principal
  @Input() tickets: Ticket[] = [];

  // Obtiene la cantidad total de registros en el sistema
  get totalTickets(): number {
    return this.tickets.length;
  }

  // Filtra y retorna los tickets con estado activo o pendiente
  get ticketsPendientes(): number {
    return this.tickets.filter(t => t.estado === 'Pendiente' || t.estado === 'Abierto').length;
  }

  // Filtra y retorna el total de tickets marcados como resueltos
  get ticketsResueltos(): number {
    return this.tickets.filter(t => t.estado === 'Resuelto').length;
  }
}