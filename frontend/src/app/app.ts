// ========================================================================= //
// CLASE PRINCIPAL: APP.TS                                                   //
// Propósito: Importar e integrar las clases exactas generadas por Angular.  //
// ========================================================================= //

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importación usando los nombres de clases exactos creados por Angular CLI
import { Navegacion } from './components/navegacion/navegacion';
import { Dashboard } from './components/dashboard/dashboard';
import { RegistroIncidentes } from './components/registro-incidentes/registro-incidentes';
import { ListadoTickets } from './components/listado-tickets/listado-tickets';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    Navegacion,
    Dashboard,
    RegistroIncidentes,
    ListadoTickets
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'HelpDesk Frontend SPA';
}