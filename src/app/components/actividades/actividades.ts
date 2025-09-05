import { Component, OnInit } from '@angular/core';
import { Myservice } from '../../services/myservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-actividades',
  imports: [CommonModule,FormsModule],
  templateUrl: './actividades.html',
  styleUrl: './actividades.css'
})
export class Actividades implements OnInit{

  actividades: any[] = [];

  constructor(private myService: Myservice) { }

  ngOnInit() {
    this.actividades = this.myService.actividadesRegistradas() || [];
  }
}