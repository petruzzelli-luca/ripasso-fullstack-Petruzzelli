import { Routes } from '@angular/router';
import { ListaPiloti } from './pages/lista-piloti/lista-piloti';
import { DettaglioPilota } from './pages/dettaglio-pilota/dettaglio-pilota';
import { Scuderia } from './pages/scuderia/scuderia';


export const routes: Routes = [
  { path: '',             component: ListaPiloti },
  { path: 'pilota/:id', component: DettaglioPilota },
  { path: 'scuderia',     component: Scuderia },
  { path: '**',           redirectTo: '' }
];
