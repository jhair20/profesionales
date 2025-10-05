import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        loadComponent: () => import('./modules/professional/professional-list/professional-list').then( s => s.ProfessionalList)
    },
    {
        path: 'agregar',
        loadComponent: () => import('./modules/professional/professional-add/professional-add').then( s => s.ProfessionalAdd)
    },
    {
        path: 'modificar/:id',
        loadComponent: () => import('./modules/professional/professional-modifica/professional-modifica').then( s => s.ProfessionalModifica)
    }
];
