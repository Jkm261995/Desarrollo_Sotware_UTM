// =========================================================================
// COMPONENTE LISTADO DE TICKETS
// Propósito: Mostrar la tabla de incidencias y emitir acciones de resolución/eliminación.
// =========================================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../app';

@Component({
  selector: 'app-listado-tickets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-tickets.html',
  styleUrl: './listado-tickets.css'
})
export class ListadoTicketsComponent {
  // Recibe la lista completa de tickets
  @Input() tickets: Ticket[] = [];

  // Emite el ID del ticket para marcarlo como resuelto
  @Output() ticketResuelto = new EventEmitter<number>();

  // Emite el ID del ticket para eliminarlo del listado
  @Output() ticketEliminado = new EventEmitter<number>();

  // Manejador del botón "Resolver"
  onResolver(id: number): void {
    this.ticketResuelto.emit(id);
  }

  // Manejador del botón "Eliminar"
  onEliminar(id: number): void {
    this.ticketEliminado.emit(id);
  }
}