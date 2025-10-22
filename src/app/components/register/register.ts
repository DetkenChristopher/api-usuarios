import { Component } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { FormsModule } from '@angular/forms';
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  //constructor de primera con el servicio
constructor(private usuarioServicio:Usuario){}

nombre:string='';
email:string='';
username:string='';
password:string='';


guardarUsuario(formulario:any){
  this.usuarioServicio.postUsuarios(formulario.value).subscribe(()=>{
    window.location.reload();
  }
)
}


}
