// ========================================================================= //
// COMPONENTE: REGISTRO-INCIDENTES.TS                                        //
// Propósito: Captura los datos del formulario y evita la recarga de página  //
//            desencadenada por el navegador.                                //
// ========================================================================= //

import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registro-incidentes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './registro-incidentes.html',
  styleUrl: './registro-incidentes.css'
})
export class RegistroIncidentes {
  // Emisor de evento para enviar el objeto creado hacia el componente padre (App)
  @Output() ticketCreado = new EventEmitter<any>();

  // Variables enlazadas a los campos del formulario con [(ngModel)]
  titulo: string = '';
  categoria: string = '';
  prioridad: string = '';
  descripcion: string = '';

  // Función principal para guardar el incidente
  guardarIncidente(event: Event) {
    // 1. FRENO DE RECARGA: Cancela el comportamiento nativo del navegador que modifica la URL
    if (event) {
      event.preventDefault();
    }

    // 2. Validar que los campos principales no estén vacíos
    if (!this.titulo || !this.categoria || !this.prioridad) {
      alert('Por favor completa todos los campos requeridos.');
      return;
    }

    // 3. Crear el objeto con la información ingresada por el usuario
    const nuevoIncidente = {
      titulo: this.titulo,
      categoria: this.categoria,
      prioridad: this.prioridad,
      descripcion: this.descripcion
    };

    // 4. Emitir el nuevo incidente hacia el componente padre (App)
    this.ticketCreado.emit(nuevoIncidente);

    // 5. Restablecer los campos de texto del formulario a vacío
    this.titulo = '';
    this.categoria = '';
    this.prioridad = '';
    this.descripcion = '';
  }
}