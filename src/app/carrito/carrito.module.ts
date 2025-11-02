import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarritoRoutingModule } from './carrito-routing.module';
import { Carrito } from './carrito';
import { CarritoService } from './carrito.service';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    Carrito
  ],
  imports: [
    //CommonModule,//parece que las importaciones no son transitivas al ser lazy loading, hay que traerlo del principio
    CarritoRoutingModule,
    SharedModule
  ],
   providers: [CarritoService]
})
export class CarritoModule { }
