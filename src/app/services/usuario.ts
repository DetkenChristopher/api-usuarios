import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Usuario {

  //primero el contructort
  constructor(private http:HttpClient){}


private API_USUARIOS="https://app-login-d1d7d-default-rtdb.firebaseio.com/"


postusers(usuario:any):Observable<any>{
  return this.http.post(`${this.API_USUARIOS}/usuario.json`, usuario)

}

getususu():Observable<any>{
  return this.http.get(`${this.API_USUARIOS}/usuario.json`)

}

getid(id:any):Observable<any>{
  return this.http.get(`${this.API_USUARIOS}/usuario/${id}.json`)

}
deletesss(id:any):Observable<any>{
  return this.http.delete(`${this.API_USUARIOS}/usuario/${id}.json`)

}


putssysy(usuario:any, id:any):Observable<any>{
  return this.http.put(`${this.API_USUARIOS}/usuario/${id}.json`, usuario)

}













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
//borrar usuario por id no es necesario del tdod den el exam
deleteUsuario(id:string):Observable<any>  {

  return this.http.delete(`${this.API_USUARIOS}/usuarios/${id}.json`)

}

//actualiza usuario
putUsuario(id:string, usuario:any): Observable<any>{
  return this.http.put(`${this.API_USUARIOS}/usuarios/${id}.json`, usuario)

}



}
