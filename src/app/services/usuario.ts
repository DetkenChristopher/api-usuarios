import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Usuario {

  constructor(private http:HttpClient){}


private API_USUARIOS="https://app-login-d1d7d-default-rtdb.firebaseio.com/"

//Guardar usuario
postUsuarios(usuario: any):Observable<any>{
  return this.http.post(`${this.API_USUARIOS}/usuarios.json`, usuario)
}

//Buscar 
getUsuario():Observable<any>{
  return this.http.get(`${this.API_USUARIOS}/usuarios.json`)
}

//Buscar por ID
getUsuarioById(id:string):Observable<any>{
  return this.http.get(`${this.API_USUARIOS}/usuarios/${id}.json`)

}
//borrar usuario por id
deleteUsuario(id:string):Observable<any>  {

  return this.http.delete(`${this.API_USUARIOS}/usuarios/${id}.json`)

}

//actualiza usuario
putUsuario(id:string, usuario:any): Observable<any>{
  return this.http.put(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario)

}



}
