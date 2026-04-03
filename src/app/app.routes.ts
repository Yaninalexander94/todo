import { Routes } from '@angular/router';
import { todoRoutes } from '../pages';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'todo',
    pathMatch: 'full',
  },
  {
    path: 'todo',
    children: todoRoutes,
  },
  {
    path: '**',
    redirectTo: 'todo',
    pathMatch: 'full',
  },
];
