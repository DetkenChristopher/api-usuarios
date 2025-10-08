import { Component } from '@angular/core';
import { Usuario } from '../../services/usuario';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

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
