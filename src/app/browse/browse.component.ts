
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application, Dialogs } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'

import { Product } from '../shared/models/product.model'
import { ProductService } from '../services/product.service'

@Component({
  standalone: false,
  selector: 'Browse',
  templateUrl: './browse.component.html',
})
export class BrowseComponent implements OnInit {
  products: Product[] = []

  constructor(
    private productService: ProductService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts()
  }

  // Pull to Refresh: agregar productos aleatorios
  refreshList(args: any): void {
    const pullRefresh = args.object

    setTimeout(() => {
      this.products = this.productService.addRandomProduct()
      pullRefresh.refreshing = false
    }, 800)
  }

  // Cambiar categoría mediante Action Dialog
  onCategoryTap(product: Product): void {
    Dialogs.action({
      title: 'Cambiar categoría',
      message: `Selecciona una categoría para ${product.name}`,
      cancelButtonText: 'Cancelar',
      actions: [
        'Smartphones',
        'Laptops',
        'Audio',
        'Tablets',
        'Gaming',
      ],
      cancelable: true,
    }).then((result) => {
      if (!result || result === 'Cancelar') {
        return
      }

      this.productService.updateCategory(product.id, result)

      this.products = this.productService.getProducts()

      android.widget.Toast.makeText(
        Application.android.context,
        `Categoría actualizada a ${result}`,
        android.widget.Toast.LENGTH_SHORT
      ).show()
    })
  }

  // Animar el icono y abrir detalles
  animateAndNavigate(args: any, product: Product): void {
    const icon = args.object

    icon.animate({
      scale: { x: 1.4, y: 1.4 },
      duration: 200,
    }).then(() => {
      return icon.animate({
        scale: { x: 1, y: 1 },
        duration: 200,
      })
    }).then(() => {
      this.onProductTap(product)
    }).catch((error) => {
      console.error('Error en la animación:', error)
      this.onProductTap(product)
    })
  }

  // Long Press exclusivo del corazón: favoritos
  onProductLongPress(product: Product): void {
    this.productService.toggleFavorite(product.id)

    this.products = this.productService.getProducts()

    const message = product.isFavorite
      ? 'Producto agregado a favoritos'
      : 'Producto eliminado de favoritos'

    android.widget.Toast.makeText(
      Application.android.context,
      message,
      android.widget.Toast.LENGTH_SHORT
    ).show()
  }

  // Navegar a los detalles
  onProductTap(product: Product): void {
    this.routerExtensions.navigate(['/detail', product.id])
  }

  // Abrir menú lateral
  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
