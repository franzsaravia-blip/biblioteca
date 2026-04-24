import { Routes } from '@angular/router';
import { AutoresComponent } from './pages/autores/autores.component';
import { LibrosComponent } from './pages/libros/libros.component';

export const routes: Routes = [
  { path: 'autores', component: AutoresComponent },
  { path: 'libros', component: LibrosComponent },
  { path: '', redirectTo: 'autores', pathMatch: 'full' }
];