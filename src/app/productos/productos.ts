import { Component, inject, OnInit } from '@angular/core';
import { ProductosService } from './productos.service';
import { ComunicacionService } from '../shared/comunicacion.service';
import { ProductoEvent } from '../shared/models/producto-event';

@Component({
  selector: 'app-productos',
  standalone: false,
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos implements OnInit{

   private comunicacion = inject(ComunicacionService);

   private productosService = inject(ProductosService);
  productos: any[] = [];

  ngOnInit(): void {
    this.productos = this.productosService.getProductos();
  }


  //versión vieja
  /*agregarAlCarrito(p: any) {
    const evento: ProductoEvent = {
      id: p.id,
      nombre: p.nombre,
      precio: p.precio,
      cantidad: 1
    };
    // Emitimos el evento global
    this.comunicacion.emitirProductoAdded(evento);
    // (opcional) feedback al usuario
    // e.g. toast o alert
    console.log('Emitido evento producto añadido:', evento);
  }*/

    //versión nueva
    agregarAlCarrito(p: ProductoEvent) {
    this.comunicacion.agregarProducto(p);
  }

}
