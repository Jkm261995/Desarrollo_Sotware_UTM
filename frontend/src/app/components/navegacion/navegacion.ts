// =========================================================================
// COMPONENTE NAVEGACIÓN (NAVEGACION COMPONENT)
// Explicación para el video: Representa la barra superior de la aplicación.
// Implementa comunicación mediante @Input (para recibir el tema) y @Output 
// (para emitir eventos al componente App cuando el usuario cambia de tema).
// =========================================================================

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navegacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navegacion.html',
  styleUrl: './navegacion.css'
})
export class NavegacionComponent {

  // Recibe el estado del tema (modo oscuro / claro) desde el componente App
  @Input() esModoOscuro: boolean = true;

  // Emisor de eventos para notificar al componente principal que alterne el tema
  @Output() toggleTema = new EventEmitter<void>();

  // =========================================================================
  // MÉTODOS MAPPED PARA LA PLANTILLA HTML
  // Explicación: Resuelve el llamado (click)="toggleModoOscuro()" de navegacion.html
  // =========================================================================

  // Función ejecutada al presionar el botón del sol/luna en el Navbar
  toggleModoOscuro(): void {
    this.toggleTema.emit();
  }
}