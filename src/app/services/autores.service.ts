import { Injectable } from '@angular/core';
import { DbService } from './db.service';

@Injectable({ providedIn: 'root' })
export class AutoresService {

  constructor(private db: DbService) {}

  agregar(autor: any) {
    const tx = this.db.db.transaction('autores', 'readwrite');
    tx.objectStore('autores').add(autor);
  }

  listar(callback: any) {
    const tx = this.db.db.transaction('autores', 'readonly');
    const req = tx.objectStore('autores').getAll();
    req.onsuccess = () => callback(req.result);
  }

  eliminar(id: number) {
    const tx = this.db.db.transaction('autores', 'readwrite');
    tx.objectStore('autores').delete(id);
  }
}