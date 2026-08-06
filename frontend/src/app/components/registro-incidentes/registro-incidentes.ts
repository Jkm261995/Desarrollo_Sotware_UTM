// =========================================================================
// COMPONENTE REGISTRO DE INCIDENTES
// Propósito: Capturar los datos del formulario y solicitar la creación del ticket.
// =========================================================================

import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Ticket } from '../../app';

@Component({
  selector: 'app-registro-incidentes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-incidentes.html',
  styleUrl: './registro-incidentes.css'
})
export class RegistroIncidentesComponent {
  // Notifica al componente padre los datos de la nueva incidencia
  @Output() ticketCreado = new EventEmitter<Omit<Ticket, 'id' | 'estado'>>();

  // Modelos de datos vinculados al HTML mediante [(ngModel)]
  titulo: string = '';
  categoria: string = '';
  prioridad: string = '';
  descripcion: string = '';

  // Procesa el formulario, valida campos vacíos y emite el evento
  onSubmit(): void {
    if (!this.titulo || !this.categoria || !this.prioridad || !this.descripcion) {
      return;
    }

    // Envío del payload con los datos ingresados
    this.ticketCreado.emit({
      titulo: this.titulo,
      categoria: this.categoria,
      prioridad: this.prioridad,
      descripcion: this.descripcion
    });

    // Reinicia los campos del formulario tras la emisión
    this.titulo = '';
    this.categoria = '';
    this.prioridad = '';
    this.descripcion = '';
  }
}