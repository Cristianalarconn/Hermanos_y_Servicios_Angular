import { Component } from '@angular/core';
import{Conexion as UiService} from '../../services/conexion';
import { Router } from '@angular/router';
@Component({
  selector: 'app-opciones',
  imports: [],
  templateUrl: './opciones.html',
  styleUrl: './opciones.scss',
})
export class Opciones {

  titulo = '';
  opciones: string[] = [];
  seleccionado = 0;

  constructor(private ui: UiService, private router: Router){
    this.ui.titulo$.subscribe(t => this.titulo = t);
    this.ui.opciones$.subscribe(o => this.opciones = o);
  }

  seleccionar(index: number){
    this.seleccionado = index;
    
    if (this.opciones[index] === 'Home') this.router.navigate(['/home']);
    if (this.opciones[index] === 'Eventos') this.router.navigate(['/eventos']);
    if (this.opciones[index] === 'Noticias') this.router.navigate(['/noticias']);
    if (this.opciones[index] === 'Perfil') this.router.navigate(['/perfil']);
    if (this.opciones[index] === 'Configuración') this.router.navigate(['/ajustes']);
  }
}

