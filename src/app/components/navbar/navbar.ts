import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Myservice } from '../../services/myservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule,FormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit{
  usuario: any = null;

  constructor(private router: Router, private myService: Myservice) {}

  ngOnInit() {
    this.usuario = this.myService.datosDeUsuario();
  }

  navegar(ruta: string) {
    this.router.navigate([`/${ruta}`]);
  }

  cerrarSesion() {
    this.myService.cerrarSesion();
    this.usuario = null;
    this.router.navigate(['/login']);
  }
}
