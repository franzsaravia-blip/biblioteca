import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutoresService } from '../../services/autores.service';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './autores.component.html'
})
export class AutoresComponent {

  nombre: string = '';
  autores: any[] = [];

  constructor(private service: AutoresService) {
    this.listar();
  }

  guardar() {
    if (!this.nombre) return;
    this.service.agregar({ nombre: this.nombre });
    this.nombre = '';
    this.listar();
  }

  listar() {
    this.service.listar((data: any) => this.autores = data);
  }

  eliminar(id: number) {
    this.service.eliminar(id);
    this.listar();
  }
}