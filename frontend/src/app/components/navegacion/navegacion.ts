// =========================================================================
// COMPONENTE NAVEGACIÓN
// Propósito: Gestionar la barra superior de la aplicación y alternar tema visual.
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
  // Recibe el estado actual del modo oscuro desde el componente padre (App)
  @Input() esModoOscuro: boolean = true;

  // Emite el evento al componente padre para alternar entre modo claro y oscuro
  @Output() toggleTema = new EventEmitter<void>();
}