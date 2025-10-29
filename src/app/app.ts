import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './cabecera/cabecera';
import { Pie} from './pie/pie';
import { LibroLista } from './libro-lista/libro-lista';




@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Cabecera,Pie,LibroLista],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Proyecto-z');
}
