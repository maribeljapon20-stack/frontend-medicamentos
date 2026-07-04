import { Component } from '@angular/core';
import { MedicamentoListaComponent } from './components/medicamento-lista/medicamento-lista';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MedicamentoListaComponent], // <-- solo esto
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  title = 'frontend-medicamentos';
}