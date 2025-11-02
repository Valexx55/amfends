import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: 'productos', loadChildren: () => import('./productos/productos.module').then(m => m.ProductosModule) }, 
  { path: 'carrito', loadChildren: () => import('./carrito/carrito.module').then(m => m.CarritoModule) }, 
  { path: 'perfil', loadChildren: () => import('./perfil/perfil.module').then(m => m.PerfilModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],//Angular mantiene un único Router global, creado en AppRoutingModule con forRoot()
  //Los módulos hijos (CarritoRoutingModule, ProductosRoutingModule, etc.)solo registran rutas adicionales dentro de ese router global mediante forChild()
  exports: [RouterModule]
})
export class AppRoutingModule { }
