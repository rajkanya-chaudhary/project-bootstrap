import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { Footer } from './footer/footer';
// import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Login,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('project-bootstrap');
}
