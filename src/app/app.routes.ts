import { Routes } from '@angular/router';
import { ListaEstudiantes } from './estudiantes/lista-estudiantes/lista-estudiantes';

export const routes: Routes = [
    {
        path: '',
        component: ListaEstudiantes,
        pathMatch: "full"
    }
];