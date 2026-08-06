// ========================================================================= //
// COMPONENTE PRINCIPAL: APP.TS                                              //
// Propósito: Administrar la lista central de tickets y enviar los datos      //
//            calculados al componente Dashboard.                             //
// ========================================================================= //

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Navegacion } from './components/navegacion/navegacion';
import { Dashboard } from './components/dashboard/dashboard';
import { RegistroIncidentes } from './components/registro-incidentes/registro-incidentes';
import { ListadoTickets } from './components/listado-tickets/listado-tickets';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    Navegacion,
    Dashboard,
    RegistroIncidentes,
    ListadoTickets
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'HelpDesk Frontend SPA';

  // 1. Arreglo inicial de tickets almacenados en memoria
  tickets: any[] = [
    {
      id: 1,
      titulo: 'Falla de red en piso 2',
      descripcion: 'Los equipos no obtienen dirección IP automática',
      categoria: 'Redes',
      prioridad: 'Alta',
      estado: 'Pendiente'
    }
  ];

  // 2. Propiedad calculada (Getter): Retorna la cantidad total de tickets
  get totalTickets(): number {
    return this.tickets.length;
  }

  // 3. Propiedad calculada (Getter): Filtra los tickets con estado 'Pendiente' o 'Abierto'
  get pendientes(): number {
    return this.tickets.filter(t => t.estado === 'Pendiente' || t.estado === 'Abierto').length;
  }

  // 4. Propiedad calculada (Getter): Filtra los tickets marcados como 'Resuelto'
  get resueltos(): number {
    return this.tickets.filter(t => t.estado === 'Resuelto').length;
  }

  // 5. Método: Asigna ID y agrega el nuevo ticket recibido desde el formulario
  agregarTicket(nuevoTicket: any) {
    nuevoTicket.id = this.tickets.length + 1;
    nuevoTicket.estado = 'Pendiente';
    // Se usa propagación de arreglos (...) para asegurar que Angular detecte el cambio de estado
    this.tickets = [...this.tickets, nuevoTicket];
  }

  // 6. Método: Cambia el estado del ticket a 'Resuelto' (Acepta 'any' para evitar error TS2345)
  resolverTicket(id: any) {
    const ticket = this.tickets.find(item => item.id == id);
    if (ticket) {
      ticket.estado = 'Resuelto';
    }
  }

  // 7. Método: Remueve el ticket seleccionado de la lista (Acepta 'any' para evitar error TS2345)
  eliminarTicket(id: any) {
    this.tickets = this.tickets.filter(item => item.id != id);
  }
}