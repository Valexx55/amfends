import { Component, inject, OnInit } from '@angular/core';
import { CarritoService } from './carrito.service';
import { ComunicacionService } from '../shared/comunicacion.service';
import { filter, Subscription } from 'rxjs';
import { ProductoEvent } from '../shared/models/producto-event';

@Component({
  selector: 'app-carrito',
  standalone: false,
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito /*implements OnInit*/ {
  
  //versión de a uno
  /*private carritoService: CarritoService = inject(CarritoService)

  private comunicacion = inject(ComunicacionService);

  
  carrito: any[] = [];
  total = 0;
  private sub!: Subscription;

  

  ngOnInit() {
    this.cargarCarrito();

    // suscribirnos a eventos globales
    this.sub = this.comunicacion.productoAdded$.subscribe((evento: ProductoEvent) => {
      // Añadimos el producto usando el servicio del módulo (aislado)
      const productoParaAgregar = { ...evento }; // copia por seguridad
      // Si quieres, puedes comprobar duplicados y aumentar cantidad:
      this.carritoService.agregarProducto(productoParaAgregar);
      // recargar estado local
      this.cargarCarrito();
      console.log('Carrito: recibido evento y agregado', productoParaAgregar);
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  cargarCarrito() {
    this.carrito = this.carritoService.obtenerCarrito();
    this.total = this.carritoService.getTotal();
  }

  vaciarCarrito() {
    this.carritoService.vaciarCarrito();
    this.cargarCarrito();
  }
  */ 
//nueva versión
    private comunicacion = inject(ComunicacionService);
  productos$ = this.comunicacion.productos$;

  vaciar() {
    this.comunicacion.vaciarProductos();
  }

  get total() {
    return this.comunicacion.getTotal();
  }
  
}
