import { Routes } from '@angular/router';
import { HomeComponent } from './modules/home/home.component';
import { PresentesComponent } from './modules/presentes/presentes.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'lista-presentes',
        component: PresentesComponent
    }
];
