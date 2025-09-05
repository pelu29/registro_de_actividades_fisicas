import { Component, OnInit } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import {
  Chart,
  ChartConfiguration,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  LineController // 👈 ESTE es el que faltaba
} from 'chart.js';
import { Myservice } from '../../services/myservice';

// 🔹 Registro obligatorio en Chart.js 4
Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController, // 👈 lo agregamos
  Title,
  Tooltip,
  Legend
);

@Component({
  selector: 'app-grafico',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './grafico.html',
  styleUrls: ['./grafico.css']
})
export class Grafico implements OnInit {
  public chartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Calorías quemadas',
        fill: true,
        tension: 0.4,
        borderColor: 'blue',
        backgroundColor: 'rgba(30,144,255,0.3)',
        pointRadius: 6,
        pointHoverRadius: 10
      }
    ]
  };

  public chartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    plugins: {
      legend: { display: true },
      title: { display: true, text: 'Calorías por día' }
    }
  };

  public chartType: 'line' = 'line';

  constructor(private servicio: Myservice) {}

  ngOnInit(): void {
    const actividades = this.servicio.actividadesRegistradas() || [];

    // 👇 Suponemos que cada actividad tiene { fecha: '2025-09-05', calorias: 300 }
    const labels = actividades.map((a: any) => a.fecha);
    const calorias = actividades.map((a: any) => a.calorias);

    this.chartData.labels = labels;
    this.chartData.datasets[0].data = calorias;

    console.log('Actividades cargadas para gráfico:', actividades);
  }
}