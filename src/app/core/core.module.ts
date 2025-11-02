import { NgModule, Optional, SkipSelf } from '@angular/core';
import { ComunicacionService } from '../shared/comunicacion.service';

// El CoreModule debe importarse SOLO en AppModule
@NgModule({
  providers: [
    ComunicacionService
  ]
})
export class CoreModule {
  /**
   * 
   * @param parentModule Este patrón (@Optional() @SkipSelf()) evita que el módulo se importe más de una vez (por ejemplo, por error desde un lazy module).
   */
  constructor(@Optional() @SkipSelf() parentModule?: CoreModule) {
    if (parentModule) {
      throw new Error(
        'CoreModule ya fue cargado. Importe este módulo únicamente en AppModule.'
      );
    }
  }
}

