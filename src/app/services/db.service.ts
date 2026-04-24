import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DbService {

  db!: IDBDatabase;

  iniciarDB() {
    const request = indexedDB.open('BibliotecaDB', 1);

    request.onupgradeneeded = (event: any) => {
      const db = event.target.result;

      db.createObjectStore('autores', { keyPath: 'id', autoIncrement: true });
      db.createObjectStore('libros', { keyPath: 'id', autoIncrement: true });
    };

    request.onsuccess = (event: any) => {
      this.db = event.target.result;
      console.log('✅ DB lista');
    };
  }
}