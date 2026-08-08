// =========================================================================
// COMPONENTE REGISTRO DE INCIDENTES (REGISTRO INCIDENTES COMPONENT)
// Explicación para el video: Captura los datos ingresados por el usuario mediante
// Two-Way Data Binding ([(ngModel)]) y emite el nuevo objeto Ticket al padre.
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

  // Notifica al componente App sobre los datos del nuevo ticket registrado
  @Output() ticketCreado = new EventEmitter<Omit<Ticket, 'id' | 'estado'>>();

  // Variables de estado vinculadas a los campos <input>, <select> y <textarea>
  titulo: string = '';
  categoria: string = '';
  prioridad: string = '';
  descripcion: string = '';

  // =========================================================================
  // MÉTODOS DE PROCESAMIENTO Y VALIDACIÓN
  // Explicación: Resuelve el llamado (ngSubmit)="guardarIncidente($event)" de la plantilla.
  // =========================================================================

  // Método puente invocado desde la plantilla (registro-incidentes.html)
  guardarIncidente(event?: Event): void {
    if (event) {
      event.preventDefault(); // Previene el comportamiento nativo de recargar la página
    }
    this.onSubmit();
  }

  // Procesa el formulario, valida que ningún campo quede vacío y emite el objeto
  onSubmit(): void {
    if (!this.titulo || !this.categoria || !this.prioridad || !this.descripcion) {
      return;
    }

    // Emisión del payload con los datos capturados
    this.ticketCreado.emit({
      titulo: this.titulo,
      categoria: this.categoria,
      prioridad: this.prioridad,
      descripcion: this.descripcion
    });

    // Limpieza de los campos del formulario
    this.titulo = '';
    this.categoria = '';
    this.prioridad = '';
    this.descripcion = '';
  }
}