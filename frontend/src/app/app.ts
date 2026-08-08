// =========================================================================
// COMPONENTE PRINCIPAL (APP COMPONENT)
// Conexión directa mediante HTTP REST a la base de datos PostgreSQL en Supabase
// =========================================================================

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient, HttpHeaders } from '@angular/common/http';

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
    HttpClientModule,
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
  tickets: Ticket[] = [];

  // URL REST de Supabase para la tabla 'tickets'
  private supabaseUrl = 'https://sawmftdbliqyplgookpj.supabase.co/rest/v1/tickets';
  
  // Reemplaza el texto con tu clave Publishable Key que empieza por sb_publishable_...
  private supabaseKey = 'sb_publishable_Tuy9oBmP1XHfzdjOi1GhGg_e0HiTnbh';

  // Opciones HTTP con las cabeceras requeridas por Supabase
  private get httpOptions() {
    return {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'apikey': this.supabaseKey,
        'Authorization': `Bearer ${this.supabaseKey}`,
        'Prefer': 'return=representation'
      })
    };
  }

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.aplicarTema();
    this.cargarTickets();
  }

  // Carga inicial de datos guardados directamente desde Supabase
  cargarTickets(): void {
    this.http.get<Ticket[]>(`${this.supabaseUrl}?select=*`, this.httpOptions).subscribe({
      next: (datos) => {
        this.tickets = datos;
      },
      error: (err) => {
        console.error('Error al consultar Supabase:', err);
      }
    });
  }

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

  // Registra un nuevo incidente en la base de datos de Supabase
  agregarTicket(nuevoTicket: any): void {
    if (!nuevoTicket) return;

    const payload = {
      titulo: nuevoTicket.titulo,
      descripcion: nuevoTicket.descripcion,
      categoria: nuevoTicket.categoria,
      prioridad: nuevoTicket.prioridad,
      estado: 'Pendiente'
    };

    this.http.post<Ticket[]>(this.supabaseUrl, payload, this.httpOptions).subscribe({
      next: () => {
        this.cargarTickets(); // Vuelve a consultar Supabase para actualizar la lista y métricas
      },
      error: (err) => {
        console.error('Error al insertar ticket en Supabase:', err);
      }
    });
  }

  // Cambia el estado del ticket a 'Resuelto' en Supabase
  resolverTicket(id: number): void {
    const url = `${this.supabaseUrl}?id=eq.${id}`;
    
    this.http.patch(url, { estado: 'Resuelto' }, this.httpOptions).subscribe({
      next: () => this.cargarTickets(),
      error: (err) => console.error('Error actualizando ticket:', err)
    });
  }

  // Elimina la fila correspondiente en la base de datos Supabase
  eliminarTicket(id: number): void {
    const url = `${this.supabaseUrl}?id=eq.${id}`;

    this.http.delete(url, this.httpOptions).subscribe({
      next: () => this.cargarTickets(),
      error: (err) => console.error('Error eliminando ticket:', err)
    });
  }
}