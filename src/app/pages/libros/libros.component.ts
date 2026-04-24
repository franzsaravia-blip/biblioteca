import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibrosService } from '../../services/libros.service';
import { AutoresService } from '../../services/autores.service';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libros.component.html'
})
export class LibrosComponent {

  titulo = '';
  autorId = 0;

  libros: any[] = [];
  autores: any[] = [];

  constructor(
    private librosService: LibrosService,
    private autoresService: AutoresService
  ) {
    this.cargarAutores();
    this.listar();
  }

  guardar() {
    if (!this.titulo || this.autorId === 0) return;

    this.librosService.agregar({
      titulo: this.titulo,
      autorId: this.autorId
    });

    this.titulo = '';
    this.listar();
  }

  listar() {
    this.librosService.listar((librosData: any) => {
      this.autoresService.listar((autoresData: any) => {

        this.libros = librosData.map((l: any) => {
          const autor = autoresData.find((a: any) => a.id == l.autorId);
          return { ...l, autorNombre: autor?.nombre };
        });

      });
    });
  }

  cargarAutores() {
    this.autoresService.listar((data: any) => this.autores = data);
  }

  eliminar(id: number) {
    this.librosService.eliminar(id);
    this.listar();
  }
}