// ========================================================================= //
// COMPONENTE: LISTADO-TICKETS.TS                                            //
// Propósito: Definir la propiedad @Input() tickets para resolver el error   //
//            NG8002 y emitir las acciones de interacción de la tabla.      //
// ========================================================================= //

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-listado-tickets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listado-tickets.html',
  styleUrl: './listado-tickets.css'
})
export class ListadoTickets {
  // CLAVE DEL ERROR NG8002: Esta línea declara la entrada que recibe [tickets]="tickets" desde app.html
  @Input() tickets: any[] = [];

  // Emisores de eventos para avisar al componente padre cuando se presiona un botón
  @Output() ticketResuelto = new EventEmitter<any>();
  @Output() ticketEliminado = new EventEmitter<any>();

  // Método ejecutado al presionar el botón "Resolver"
  onResolver(id: any) {
    this.ticketResuelto.emit(id);
  }

  // Método ejecutado al presionar el botón "Eliminar"
  onEliminar(id: any) {
    this.ticketEliminado.emit(id);
  }
}