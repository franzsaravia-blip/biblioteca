import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { DbService } from './services/db.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html'
})
export class AppComponent {

  constructor(private db: DbService) {
    this.db.iniciarDB();
  }

}