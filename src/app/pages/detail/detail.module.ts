import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';
import { DetailComponent } from './detail.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptRouterModule.forChild([{ path: '', component: DetailComponent }]),
  ],
  declarations: [DetailComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class DetailModule {}
