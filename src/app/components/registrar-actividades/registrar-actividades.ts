import { Component, OnInit } from '@angular/core';
import { Myservice } from '../../services/myservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-registrar-actividades',
  imports:[CommonModule,FormsModule],
  templateUrl: './registrar-actividades.html',
  styleUrls: ['./registrar-actividades.css']
})
export class RegistrarActividades implements OnInit {
  actividad = {
    tipo: '',
    duracion: '',
    fecha: '',
    calorias: ''
  };

  actividades: any[] = [];

  constructor(private myService: Myservice) {}

  ngOnInit() {
    this.cargarActividades();
  }

  registrarActividad() {
    this.myService.registrarActividad(this.actividad);
    this.actividad = {
      tipo: '',
      duracion: '',
      fecha: '',
      calorias: ''
    };
    this.cargarActividades();
  }

  cargarActividades() {
    this.actividades = this.myService.actividadesRegistradas() || [];
  }
}
