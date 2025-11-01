import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Toasty } from '@triniwiz/nativescript-toasty';
import { action } from '@nativescript/core';

@Component({
  selector: 'ns-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  searchText: string = '';
  items: Array<{ id: number; name: string; category: string }> = [
    { id: 1, name: 'Producto A', category: 'General' },
    { id: 2, name: 'Producto B', category: 'General' },
    { id: 3, name: 'Producto C', category: 'General' }
  ];

  constructor(private router: RouterExtensions) {}

  // ✅ Filtro dinámico de búsqueda
  get filteredItems() {
    return this.items.filter(item =>
      item.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // ✅ Pull-to-refresh (agrega producto aleatorio)
  onPullToRefresh(args: any) {
    const listView = args.object;
    setTimeout(() => {
      this.items.unshift({
        id: Math.floor(Math.random() * 10000),
        name: 'Nuevo producto ' + Math.floor(Math.random() * 1000),
        category: 'Aleatorio'
      });
      listView.notifyPullToRefreshFinished();
      new Toasty({ text: 'Lista actualizada' }).show();
    }, 800);
  }

  // ✅ Diálogo de acción para cambiar categoría
  async openCategoryDialog(item: any) {
    const result = await action({
      message: 'Selecciona categoría:',
      cancelButtonText: 'Cancelar',
      actions: ['General', 'Favorito', 'Oferta']
    });
    if (result && result !== 'Cancelar') {
      item.category = result;
      new Toasty({ text: `Categoría: ${result}` }).show();
    }
  }

  // ✅ Navegación a detalle
  goDetail(item: any) {
    this.router.navigate(['/detail', item.id], { transition: { name: 'fade' } });
  }

  // ✅ Ir al formulario
  goForm() {
    this.router.navigate(['/form']);
  }

  // ✅ Animación y gesto
  animateIcon(event: any) {
  const view = event.object; // 👈 aquí tomamos el Label que lanzó el evento
  view.animate({ rotate: 360, duration: 600 }).then(() => (view.rotate = 0));
   }


  onDoubleTap() {
    new Toasty({ text: 'Double tap detectado' }).show();
  }
}
