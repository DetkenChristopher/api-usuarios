import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { Pagina404 } from './pages/pagina404/pagina404';
import { Productos } from './pages/productos/productos';
import { Perfil } from './components/perfil/perfil';
import { Auth } from './services/auth';
import { authGuard } from './guards/auth-guard';
import { EditarUsuario } from './components/editar-usuario/editar-usuario';
import { Personaje } from './pages/personaje/personaje';


export const routes: Routes = [

    {path:"", redirectTo:"/home", pathMatch:'full'},
    {path:"home", component:Home,},
    {path:"login", component:Login},
    {path:"register", component:Register},
    {path:"productos", component:Productos, canActivate:[authGuard]},
    {path:"perfil", component:Perfil},
    //ruta dinamica :id
    {path:"editar-usuario/:id", component:EditarUsuario},
    {path:"personaje", component:Personaje},


    {path:'**', component:Pagina404},


];
