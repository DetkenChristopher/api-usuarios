import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../services/usuario';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-editar-usuario',
  imports: [FormsModule],
  templateUrl: './editar-usuario.html',
  styleUrl: './editar-usuario.css'
})
export class EditarUsuario {

constructor(private Usuarioservicio:Usuario, private router:Router,
   private ruta:ActivatedRoute){}

id:string='';
usuario:any={nombre:'',username:'',email:'', password:''}

ngOnInit():void{
  this.ruta.params.subscribe(params=>{
    this.id=params['id']
    this.Usuarioservicio.getUsuarioById(this.id).subscribe(u=>{
      this.usuario = u; 
    });
  });
}
editarUsuario(formulario:any):void{
  const usuarioActualizado={...formulario.value, id: this.id};
  this.Usuarioservicio.putUsuario(this.id, usuarioActualizado).subscribe(()=>{
    localStorage.setItem('usuario',JSON.stringify(usuarioActualizado));
    this.router.navigate(['/perfil']);
  })
}
}
