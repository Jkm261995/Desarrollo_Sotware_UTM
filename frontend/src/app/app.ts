// =========================================================================
// COMPONENTE PRINCIPAL (APP COMPONENT)
// Explicación para el video: Administra el estado global, sincroniza los datos 
// mediante peticiones HTTP (GET/POST) hacia el Backend/Supabase y gestiona el tema.
// =========================================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';

import { NavegacionComponent } from './components/navegacion/navegacion';
import { DashboardComponent } from './components/dashboard/dashboard';
import { RegistroIncidentesComponent } from './components/registro-incidentes/registro-incidentes';
import { ListadoTicketsComponent } from './components/listado-tickets/listado-tickets';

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
    HttpClientModule, // Habilita la comunicación HTTP con la API / Backend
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

  // Colección global de datos reactiva
  tickets: Ticket[] = [];

  // URL del servicio Backend conectado a Supabase/PostgreSQL
  // (Reemplaza con la URL de tu API en Render/Railway si aplica)
  private apiUrl = 'https://tu-backend-api.com/api/tickets'; 

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.aplicarTema();
    this.cargarTickets();
  }

  // Carga inicial de datos guardados en Supabase a través del Backend
  cargarTickets(): void {
    this.http.get<Ticket[]>(this.apiUrl).subscribe({
      next: (datos) => {
        this.tickets = datos;
      },
      error: (err) => {
        console.warn('Backend no disponible, trabajando con estado local dinámico:', err);
      }
    });
  }

  // Alterna la variable de tema visual
  toggleModoOscuro(): void {
    this.esModoOscuro = !this.esModoOscuro;
    this.aplicarTema();
  }

  aplicarTema(): void {
    if (this.esModoOscuro) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }

  // Agrega un nuevo ticket y actualiza la vista y la BD
  agregarTicket(nuevoTicket: any): void {
    if (!nuevoTicket) return;

    const idCalculado = this.tickets.length > 0 ? Math.max(...this.tickets.map(t => t.id)) + 1 : 1;

    const ticketCompleto: Ticket = {
      id: idCalculado,
      titulo: nuevoTicket.titulo || '',
      descripcion: nuevoTicket.descripcion || '',
      categoria: nuevoTicket.categoria || '',
      prioridad: nuevoTicket.prioridad || '',
      estado: 'Pendiente'
    };

    // 1. REACTIVIDAD INMEDIATA: Reasignar el arreglo desencadena la detección de cambios en Angular
    this.tickets = [...this.tickets, ticketCompleto];

    // 2. PERSISTENCIA EN BD: Envía el ticket por HTTP POST al backend conectado a Supabase
    this.http.post<Ticket>(this.apiUrl, ticketCompleto).subscribe({
      next: (respuesta) => {
        console.log('Ticket guardado correctamente en Supabase/BD:', respuesta);
      },
      error: (err) => {
        console.error('Error al guardar en la BD (se mantiene en la vista local):', err);
      }
    });
  }

  // Cambia el estado a 'Resuelto' localmente y en BD
  resolverTicket(id: number): void {
    const ticket = this.tickets.find(t => t.id === id);
    if (ticket) {
      ticket.estado = 'Resuelto';
      this.tickets = [...this.tickets]; // Notifica el cambio a la vista

      this.http.put(`${this.apiUrl}/${id}`, { estado: 'Resuelto' }).subscribe({
        error: (err) => console.error('Error actualizando ticket:', err)
      });
    }
  }

  // Elimina un ticket localmente y en BD
  eliminarTicket(id: number): void {
    this.tickets = this.tickets.filter(t => t.id !== id);

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      error: (err) => console.error('Error eliminando ticket:', err)
    });
  }
}