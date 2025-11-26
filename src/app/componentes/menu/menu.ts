import { Component } from '@angular/core';
import{Conexion as UiService} from '../../services/conexion';


@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {

  actual = 1;

  constructor(private ui: UiService){}

  modoInicio(){
    this.actual = 1;
    this.ui.setTitulo('Inicio');
    this.ui.setOpciones(['Home', 'Noticias', 'Eventos']);
  }

  modoUsuario(){
    this.actual = 2;
    this.ui.setTitulo('Usuario');
    this.ui.setOpciones(['Perfil', 'Historial', 'Amigos']);
  }

  modoAjustes(){
    this.actual = 3;
    this.ui.setTitulo('Ajustes');
    this.ui.setOpciones(['Configuración', 'Seguridad', 'Preferencias']);
  }
}
