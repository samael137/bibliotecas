import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-libro-lista',
  imports: [CommonModule],
  templateUrl: './libro-lista.html',
  styleUrl: './libro-lista.css'
})
export class LibroLista {
  nombre = 'Usuario'; // ← AÑADE ESTA PROPIEDAD
  
  // También necesitas definir la propiedad 'libros'
  libros = [
    { titulo: 'El Quijote', autor: 'Miguel de Cervantes' },
    { titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez' },
    { titulo: '1984', autor: 'George Orwell' }
  ];

}
