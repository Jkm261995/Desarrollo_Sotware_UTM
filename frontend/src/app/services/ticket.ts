// ========================================================================= //
// SERVICIO: TICKET.SERVICE.TS                                               //
// Propósito: Gestionar el intercambio de datos HTTP asíncronos entre la     //
//            SPA de Angular y la API RESTful del Backend.                   //
// ========================================================================= //

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Estructura de datos para un Ticket de Incidente
export interface Ticket {
  id?: string;
  titulo: string;
  descripcion: string;
  categoria: string;
  prioridad: string;
  estado?: string;
  fechaCreacion?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  // Dirección de la API Backend (reemplazar con tu URL de backend desplegado o local)
  private apiUrl = 'http://localhost:3000/api/tickets';

  constructor(private http: HttpClient) {}

  // 1. Obtener todos los incidentes
  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>(this.apiUrl);
  }

  // 2. Registrar un nuevo incidente
  crearTicket(ticket: Ticket): Observable<Ticket> {
    return this.http.post<Ticket>(this.apiUrl, ticket);
  }
}