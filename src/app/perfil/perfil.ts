import { Component, inject } from '@angular/core';
import { PerfilService } from './perfil.service';

@Component({
  selector: 'app-perfil',
  standalone: false,
  templateUrl: './perfil.html',
  styleUrl: './perfil.css',
})
export class Perfil {

  private perfilService = inject(PerfilService);
  perfil: any;

  ngOnInit(): void {
    this.perfil = this.perfilService.getPerfil();
  }

}
