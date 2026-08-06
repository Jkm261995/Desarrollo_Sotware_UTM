import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navegacion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navegacion.html',
  styleUrl: './navegacion.css'
})
export class Navegacion {
  // Variable para controlar el estado del botón
  esModoOscuro: boolean = false;

  // Alterna la clase 'dark-mode' en la etiqueta <body> del documento
  toggleModoOscuro() {
    this.esModoOscuro = !this.esModoOscuro;
    if (this.esModoOscuro) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}