import { Injectable } from '@angular/core';
import { DbService } from './db.service';

@Injectable({ providedIn: 'root' })
export class LibrosService {

  constructor(private db: DbService) {}

  agregar(libro: any) {
    const tx = this.db.db.transaction('libros', 'readwrite');
    tx.objectStore('libros').add(libro);
  }

  listar(callback: any) {
    const tx = this.db.db.transaction('libros', 'readonly');
    const req = tx.objectStore('libros').getAll();
    req.onsuccess = () => callback(req.result);
  }

  eliminar(id: number) {
    const tx = this.db.db.transaction('libros', 'readwrite');
    tx.objectStore('libros').delete(id);
  }
}