import { Routes } from '@angular/router';
import { Mogador } from './pages/mogador/mogador';
import { Home } from './pages/home/home';
import { Farmador } from './pages/farmador/farmador';

export const routes: Routes = [
    {path:'mogador', component: Mogador},
    {path:'farmador', component: Farmador},
    {path:'home', component: Home}

];
