import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Carrito } from './carrito';

const routes: Routes = [{ path: '', component: Carrito }];

@NgModule({
  imports: [RouterModule.forChild(routes)],//CarritoRoutingModule sí necesita configurar rutas, por lo que debe importar RouterModule.forChild(routes), aunque el SharedModule ya exporte RouterModule   
  exports: [RouterModule] //para que CarritoModule herede sus rutas
})
export class CarritoRoutingModule { }
