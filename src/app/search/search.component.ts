
import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { RouterExtensions } from '@nativescript/angular'

import { Product } from '../shared/models/product.model'
import { ProductService } from '../services/product.service'

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
})
export class SearchComponent implements OnInit {
  products: Product[] = []
  searchText = ''

  constructor(
    private productService: ProductService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getProducts()
  }

  filterProducts(): void {
  const query = this.searchText.trim()

  if (query.length === 0) {
    this.products = this.productService.getProducts()
    return
  }

  if (query.length < 3) {
    this.products = []
    return
  }

  this.products = this.productService.searchProducts(query)
}

  onProductTap(product: Product): void {
    this.routerExtensions.navigate(['/detail', product.id])
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
