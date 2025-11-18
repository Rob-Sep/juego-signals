import { Routes } from '@angular/router';
import { Home } from './home/home';
import { JuegoNumeros } from './juego-numeros/juego-numeros';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'juego-numeros', component: JuegoNumeros },
  { path: '**', redirectTo: '/home' }
];
