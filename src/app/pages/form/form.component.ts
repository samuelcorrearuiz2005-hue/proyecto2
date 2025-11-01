import { Component } from '@angular/core';
import { Toasty } from '@triniwiz/nativescript-toasty';

@Component({
  selector: 'ns-form',
  templateUrl: './form.component.html',
})
export class FormComponent {
  nombre = '';
  email = '';
  edad = '';

  guardar() {
    if (!this.nombre.trim() || !this.email.trim()) {
      new Toasty({ text: 'Completa todos los campos.' }).show();
      return;
    }

    if (this.nombre.length < 3) {
      new Toasty({ text: 'El nombre debe tener al menos 3 caracteres.' }).show();
      return;
    }

    new Toasty({ text: `Datos guardados: ${this.nombre}` }).show();
  }
}
