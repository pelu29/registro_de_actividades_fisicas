import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Myservice } from '../../services/myservice';
import { OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home  implements OnInit{

  ngOnInit(): void {
    const datos = this.servicio.datosDeUsuario();
    this.datosUsuario = datos;
    console.log(this.datosUsuario);
  }

  constructor(private router:Router,private servicio:Myservice){}

  datosUsuario:any=null

  navegar(ruta:string){
    this.router.navigate([`/${ruta}`])
  }

  aliasUsuario(){

  }
}
