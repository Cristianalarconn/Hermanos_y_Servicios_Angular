import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Conexion {
  private _titulo = new BehaviorSubject<string>('Inicio');
  titulo$ = this._titulo.asObservable();

  private _opciones = new BehaviorSubject<string[]>(['Home', 'Noticias', 'Eventos','Proximamente...']);
  opciones$ = this._opciones.asObservable();

  setTitulo(titulo: string) {
    this._titulo.next(titulo);
  }

  setOpciones(lista: string[]) {
    this._opciones.next(lista);
  }
}

