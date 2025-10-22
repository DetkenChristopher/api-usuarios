import { Component } from '@angular/core';
import { PersonajeService } from '../../services/personaje';
import { Personaje } from '../../Models/personaje';


@Component({
  selector: 'app-tabla-personaje',
  imports: [],
  templateUrl: './tabla-personaje.html',
  styleUrl: './tabla-personaje.css'
})
export class TablaPersonaje {

  constructor (private servicioPersonaje:PersonajeService){}

  personaje: Personaje[]=[];
  



  ngOnInit(){
    this.servicioPersonaje.getPersonaje().subscribe(data=>{
      this.personaje=data.items
    })
  }

  





}
