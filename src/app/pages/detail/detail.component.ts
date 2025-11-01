import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Toasty } from '@triniwiz/nativescript-toasty';

@Component({
  selector: 'ns-detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  itemId!: number;
  itemName = '';
  category = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // obtiene el parámetro :id de la ruta
    this.itemId = Number(this.route.snapshot.params['id']);

    // simula cargar datos del producto
    switch (this.itemId) {
      case 1:
        this.itemName = 'Producto A';
        this.category = 'General';
        break;
      case 2:
        this.itemName = 'Producto B';
        this.category = 'General';
        break;
      case 3:
        this.itemName = 'Producto C';
        this.category = 'General';
        break;
      default:
        this.itemName = 'Desconocido';
        this.category = 'N/A';
        break;
    }

    new Toasty({ text: `Mostrando detalle del producto ${this.itemName}` }).show();
  }
}
