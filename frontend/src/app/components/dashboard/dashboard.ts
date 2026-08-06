// ========================================================================= //
// COMPONENTE: DASHBOARD.TS (RESUMEN DE MÉTRICAS)                            //
// Propósito: Recibir métricas dinámicas desde el componente padre mediante  //
//            los decoradores @Input() y permitir su renderizado visual.     //
// ========================================================================= //

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  // Decorador @Input(): Permite que la variable 'total' reciba datos desde fuera (componente padre)
  @Input() total: number = 0;

  // Decorador @Input(): Permite recibir el total de tickets en estado Pendiente
  @Input() pendientes: number = 0;

  // Decorador @Input(): Permite recibir el total de tickets en estado Resuelto
  @Input() resueltos: number = 0;
}