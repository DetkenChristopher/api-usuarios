import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Usuario } from './usuario';
import { Login } from '../components/login/login';
import { map, Observable } from 'rxjs';
import { JsonPipe } from '@angular/common';


@Injectable({
  providedIn: 'root'
})
export class Auth {
  
//revisar de donde se inyecta el usuario+>
  constructor(private usuarioServicio:Usuario){}

  Login(username:string, password:string):Observable<any | null>{
    return this.usuarioServicio.getUsuario().pipe(
      map((data:any) =>{
        const usuarios=Object.entries(data).map(([id,value]:any)=>{
          return{id, ...value}
        });
        const user=usuarios.find((u:any)=>
          u.username===username && u.password===password);
        if(user){
          localStorage.setItem('usuario', JSON.stringify(user));
          return user;
        }else{
          return null;
        }
      })
    )
  };

  LogIN(username:string, password:string):Observable<any|null>{
    return this.usuarioServicio.getUsuario().pipe(map((data:any)=>{
      const usuario=Object.entries(data).map(([id, value]:any)=>{
        return{id,...value}
      })
      const user=usuario.find((u:any)=>
      u.username===username && u.password===password);
      if(user){
        localStorage.setItem('usuario', JSON.stringify(user));
        return user;
      }else{
        return null
      }
    }))



  }

  logOut(){
    return localStorage.removeItem('usuario')
  }

  obtener():any{
    const u= localStorage.getItem('usuario')
    return u? JSON.parse(u):null
  }
  
  logeafo():boolean{
    return !! localStorage.getItem('usuario')
  }
  


  //Funcion para cerrar la sesion
  logout(){
    localStorage.removeItem('usuario');
  }
  //funcion para obtener los datos del usuario que inicio sesion
    getUsuario():any{
    const u= localStorage.getItem('usuario');
    return u ? JSON.parse(u): null;
  }
  //Verifica si hay un usuario logeado
  sesionIniciada():boolean{
    return !! localStorage.getItem('usuario');
  }

  
}
