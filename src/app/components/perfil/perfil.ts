import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-perfil',
  imports: [RouterLink],
  templateUrl: './perfil.html',
  styleUrl: './perfil.css'
})
export class Perfil {

  usuario:any;
  
  constructor(private Authservice:Auth, private router:Router){
    this.usuario=this.Authservice.getUsuario();
  }

  logout(){
    this.Authservice.logout();
    this.router.navigate(['/login']);
  }
}
