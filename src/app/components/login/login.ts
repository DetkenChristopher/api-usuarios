import { Component } from '@angular/core';
import { authGuard } from '../../guards/auth-guard';
import { Auth } from '../../services/auth';
import {  Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {


username:string='';
password:string='';

constructor(private Auth:Auth, private router:Router){}






login(){
  this.Auth.Login(this.username, this.password).subscribe(user=>{
    if(user){
      this.router.navigate(['/perfil']);
    }else{
      alert('Usuario o contrasena')
    }
  })
}



}
