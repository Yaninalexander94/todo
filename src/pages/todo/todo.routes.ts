import { Routes } from '@angular/router';
import { TodoList } from '../../widgets';

export const todoRoutes: Routes = [
  {
    path: '',
    component: TodoList,
    children: [
      {
        path: 'list',
        component: TodoList,
        pathMatch: 'full',

      },
      {
        path: '**',
        redirectTo: 'list',
        pathMatch: 'full',
      },
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
      },
    ],
  },
];
