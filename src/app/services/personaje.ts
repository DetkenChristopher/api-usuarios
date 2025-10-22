import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Personaje } from '../Models/personaje';

@Injectable({
  providedIn: 'root'
})
export class PersonajeService {
 
  constructor(private http: HttpClient){}


    private API_PERSONAJES='https://futuramaapi.com/api/characters'

    //espera los datos oJO!!!!!!!!!!!!!!!!!!!!!!
  getPersonaje():Observable<{items:Personaje[]}>{
    return this.http.get<{items:Personaje[]}>(this.API_PERSONAJES)
  };
}
