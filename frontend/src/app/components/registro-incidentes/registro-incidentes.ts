// =========================================================================
// COMPONENTE REGISTRO DE INCIDENTES (REGISTRO INCIDENTES COMPONENT)
// Explicación para el video: Procesa la entrada del usuario, valida que los
// campos no estén vacíos y notifica al componente padre (App) mediante @Output.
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

  // Evento de salida para enviar la información del nuevo ticket hacia el App Component
  @Output() ticketCreado = new EventEmitter<Omit<Ticket, 'id' | 'estado'>>();

  // Propiedades vinculadas a la vista mediante [(ngModel)]
  titulo: string = '';
  categoria: string = '';
  prioridad: string = '';
  descripcion: string = '';

  // Método ejecutado por el evento (ngSubmit) del formulario
  guardarIncidente(event?: Event): void {
    if (event) {
      event.preventDefault(); // Detiene el comportamiento nativo de recarga web
    }
    this.onSubmit();
  }

  // Validación y envío del formulario
  onSubmit(): void {
    // Validar si algún campo clave está vacío
    if (!this.titulo.trim() || !this.categoria || !this.prioridad || !this.descripcion.trim()) {
      alert('Por favor, completa todos los campos requeridos.');
      return;
    }

    // Emite el objeto con los datos capturados al componente padre
    this.ticketCreado.emit({
      titulo: this.titulo,
      categoria: this.categoria,
      prioridad: this.prioridad,
      descripcion: this.descripcion
    });

    // Notificación de éxito para confirmación del usuario
    alert('¡Incidente registrado con éxito!');

    // Limpieza de campos del formulario
    this.titulo = '';
    this.categoria = '';
    this.prioridad = '';
    this.descripcion = '';
  }
}