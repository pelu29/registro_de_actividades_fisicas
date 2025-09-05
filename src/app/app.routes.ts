import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { RegistrarActividades } from './components/registrar-actividades/registrar-actividades';
import { Actividades } from './components/actividades/actividades';
import { authGuard } from './guards/auth-guard';
import { Grafico } from './components/grafico/grafico';

export const routes: Routes = [
    {path:'',redirectTo:'/home',pathMatch:'full'},
    {path:'home',component:Home,canActivate:[authGuard]},
    {path:'login',component:Login},
    {path:'registerActividades',component:RegistrarActividades},
    {path:'actividades',component:Actividades},
    {path:'grafico',component:Grafico}
];
