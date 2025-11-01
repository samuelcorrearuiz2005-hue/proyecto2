import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptRouterModule } from '@nativescript/angular';
import { FormsModule } from '@angular/forms';
import { FormComponent } from './form.component';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    FormsModule,
    NativeScriptRouterModule.forChild([{ path: '', component: FormComponent }]),
  ],
  declarations: [FormComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class FormModule {}
