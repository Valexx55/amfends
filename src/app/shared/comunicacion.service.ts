
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, ReplaySubject, Subject } from 'rxjs';
import { ProductoEvent } from './models/producto-event';

@Injectable({
  providedIn: 'root'
})
export class ComunicacionService {

 //private productoAddedSubject = new Subject<ProductoEvent>();
 
 //private productoAddedSubject = new BehaviorSubject<ProductoEvent | null>(null);
 //última mejora, con un array
 //private productoAddedSubject = new ReplaySubject<ProductoEvent>(1);
 private productoAddedSubject = new BehaviorSubject<ProductoEvent[]>([]);
 productos$: Observable<ProductoEvent[]> = this.productoAddedSubject.asObservable();

 

  // Observable público (solo lectura)
  //por convención de que emite un observalbe, se le pone dolar
   //productoAddedSubject = new Subject<ProductoEvent>();
  //última mejora, con un array
  //productoAdded$ = this.productoAddedSubject.asObservable();

  // Método para emitir el evento
  /*emitirProductoAdded(producto: ProductoEvent) {
    this.productoAddedSubject.next(producto);
  }*/

   constructor() {
    console.log('🛰️ Nueva instancia de ComunicacionService creada');
  }


  //nueva versión

  agregarProducto(producto: ProductoEvent) {
    const actual = this.productoAddedSubject.value;
    const idx = actual.findIndex(p => p.id === producto.id);

    if (idx > -1) {
      // si ya existe, incrementamos cantidad
      actual[idx].cantidad = (actual[idx].cantidad || 1) + 1;
      this.productoAddedSubject.next([...actual]);
    } else {
      // añadimos nuevo producto
      /**
       * Copia el array actual (...actual).

Crea un nuevo objeto producto con cantidad: 1.

Crea un nuevo array combinando ambos.

Emite ese nuevo array por el BehaviorSubject.

✅ De esta forma, no alteras el array original, y cualquier suscriptor recibe una nueva referencia (Angular lo detecta y actualiza la vista).

si sólo hacemos push, no se modifica la referencia y angular puede no tdetecetar ningún cambio
y por tanto, no propagar la reacción ante el cambio de estado
       */
      this.productoAddedSubject.next([...actual, { ...producto, cantidad: 1 }]);
    }
  }

  // Eliminar un producto del carrito
  eliminarProducto(id: number) {
    const actual = this.productoAddedSubject.value.filter(p => p.id !== id);
    this.productoAddedSubject.next(actual);
  }

  // Vaciar la lista
  vaciarProductos() {
    this.productoAddedSubject.next([]);
  }

  // Obtener el total (por conveniencia)
  getTotal() {
    return this.productoAddedSubject.value.reduce(
      (acc, p) => acc + p.precio * (p.cantidad ?? 1),
      0
    );
  }
}
