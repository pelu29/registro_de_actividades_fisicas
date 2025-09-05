import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Myservice {

  registrarUsuario(correo: string, contraseña: string, alias: string, telefono: number) {
    const usuario = {
      correo: correo,
      contraseña: contraseña,
      alias: alias,
      telefono: telefono
    };
    localStorage.setItem("usuario", JSON.stringify(usuario));
  }

  datosDeUsuario() {
    const data = localStorage.getItem('usuario');
    if (data) {
      return JSON.parse(data);
    } else {
      return null;
    }
  }

  registrarActividad(actividad: any) {
    // Obtiene el array de actividades o lo inicializa vacío
    const actividades = JSON.parse(localStorage.getItem('actividades') || '[]');
    actividades.push(actividad);
    localStorage.setItem('actividades', JSON.stringify(actividades));
  }

  actividadesRegistradas(){
    const actividades = localStorage.getItem('actividades');
    if(actividades){
      return JSON.parse(actividades);
    }else{
      return null;
    }
  }

  cerrarSesion(){
    localStorage.clear();
  }
}
