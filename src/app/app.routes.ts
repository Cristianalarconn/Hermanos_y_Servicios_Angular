import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Perfil } from './pages/perfil/perfil';
import { Ajustes } from './pages/ajustes/ajustes';
import { Noticias } from './pages/noticias/noticias';
import { Eventos } from './pages/eventos/eventos';

export const routes: Routes = [
     { path: 'home', component: Home},
     { path: 'perfil', component: Perfil},
     { path: 'Ajustes', component:Ajustes},
     { path: 'noticias', component: Noticias},
     { path: 'eventos', component: Eventos},
     { path: '**', redirectTo: 'home' }
];
