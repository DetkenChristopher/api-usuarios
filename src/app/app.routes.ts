import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { Pagina404 } from './pages/pagina404/pagina404';
import { Productos } from './pages/productos/productos';

export const routes: Routes = [

    {path:"", redirectTo:"/home", pathMatch:'full'},
    {path:"home", component:Home,},
    {path:"login", component:Register},
    {path:"register", component:Login},
    {path:"productos", component:Productos},


    {path:'**', component:Pagina404},


];
