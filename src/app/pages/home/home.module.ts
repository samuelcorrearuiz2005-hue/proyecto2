import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';
import { FormsModule } from '@angular/forms';
import { HomeComponent } from './home.component';
import { NativeScriptRouterModule } from '@nativescript/angular';

@NgModule({
  declarations: [HomeComponent],
  imports: [
    NativeScriptCommonModule,
    FormsModule,
    NativeScriptRouterModule.forChild([{ path: '', component: HomeComponent }]),
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class HomeModule {}
