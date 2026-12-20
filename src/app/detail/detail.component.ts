import { Component, OnInit } from '@angular/core'
import { ActivatedRoute } from '@angular/router'
import { Product } from '../shared/models/product.model'
import { ProductService } from '../services/product.service'

@Component({
  standalone: false,
  selector: 'Detail',
  templateUrl: './detail.component.html',
})
export class DetailComponent implements OnInit {
  product: Product | undefined = undefined

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id'])
    this.product = this.productService.getProductById(id)
  }
}