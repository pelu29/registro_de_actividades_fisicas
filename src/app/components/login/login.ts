import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Myservice } from '../../services/myservice';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  constructor(private router:Router,private servicio:Myservice){}

  correo:string='';
  contrasena:string='';
  alias:string='';
  telefono:number=0;

  navegar(ruta:string){
    this.router.navigate([`/${ruta}`])
  }

  registrarUsuario(){
    this.servicio.registrarUsuario(this.correo,this.contrasena,this.alias,this.telefono);
    this.navegar('home');
  }
}
