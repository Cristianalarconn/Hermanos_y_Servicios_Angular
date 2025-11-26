import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './componentes/menu/menu';
import { Opciones } from './componentes/opciones/opciones';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Menu,Opciones],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('comunicacion-app');
}
