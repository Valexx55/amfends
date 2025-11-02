import { Injectable } from '@angular/core';

@Injectable()
export class PerfilService {

private perfil = { nombre: 'Usuario Demo', correo: 'usuario@demo.com' };

  getPerfil() {
    return this.perfil;
  }

  actualizarPerfil(nombre: string, correo: string) {
    this.perfil = { nombre, correo };
  }
}
