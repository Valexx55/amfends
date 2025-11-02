import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PerfilRoutingModule } from './perfil.routing.module';
import { Perfil } from './perfil';
import { PerfilService } from './perfil.service';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    Perfil
  ],
  imports: [
    PerfilRoutingModule,
    SharedModule
  ],
  providers: [PerfilService]
})
export class PerfilModule { }
