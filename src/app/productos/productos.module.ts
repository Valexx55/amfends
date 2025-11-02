import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductosRoutingModule } from './productos-routing.module';
import { Productos } from './productos';
import { ProductosService } from './productos.service';
import { SharedModule } from '../shared/shared.module';


@NgModule({
  declarations: [
    Productos
  ],
  imports: [
    CommonModule,
    ProductosRoutingModule,
    SharedModule
  ], 
  providers: [ProductosService]

})
export class ProductosModule { 

  constructor() {
    console.log('✅ Módulo Productos cargado (lazy loading activo)');
  }
}
