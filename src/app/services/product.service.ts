import { Injectable } from '@angular/core'
import { Product } from '../shared/models/product.model'

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'iPhone 16',
      category: 'Smartphones',
      price: 16999,
      description: 'Smartphone Apple con pantalla Super Retina XDR.',
      icon: '📱',
      isFavorite: false,
    },
    {
      id: 2,
      name: 'MacBook Air M3',
      category: 'Laptops',
      price: 22999,
      description: 'Laptop Apple con procesador M3.',
      icon: '💻',
      isFavorite: false,
    },
    {
      id: 3,
      name: 'AirPods Pro 2',
      category: 'Audio',
      price: 4999,
      description: 'Audífonos inalámbricos con cancelación de ruido.',
      icon: '🎧',
      isFavorite: false,
    },
    {
      id: 4,
      name: 'iPad Air',
      category: 'Tablets',
      price: 13999,
      description: 'Tablet Apple para productividad y entretenimiento.',
      icon: '📲',
      isFavorite: false,
    },
    {
      id: 5,
      name: 'Samsung Galaxy S25',
      category: 'Smartphones',
      price: 18999,
      description: 'Smartphone Samsung de última generación.',
      icon: '📱',
      isFavorite: false,
    },
  ]

  getProducts(): Product[] {
    return [...this.products]
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id)
  }

  searchProducts(query: string): Product[] {
    const search = query.toLowerCase().trim()

    return this.products.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    )
  }

  toggleFavorite(id: number): void {
    const product = this.getProductById(id)

    if (product) {
      product.isFavorite = !product.isFavorite
    }
  }

  updateCategory(id: number, category: string): void {
    const product = this.getProductById(id)

    if (product) {
      product.category = category
    }
  }

  addRandomProduct(): Product[] {
    const randomProducts = [
      {
        name: 'Sony WH-1000XM5',
        category: 'Audio',
        price: 6999,
        description: 'Audífonos premium con cancelación de ruido.',
        icon: '🎧',
      },
      {
        name: 'ASUS ROG Ally X',
        category: 'Gaming',
        price: 17999,
        description: 'Consola portátil para videojuegos de PC.',
        icon: '🎮',
      },
      {
        name: 'Samsung Galaxy Tab',
        category: 'Tablets',
        price: 8999,
        description: 'Tablet Samsung para entretenimiento.',
        icon: '📲',
      },
    ]

    const random = randomProducts[
      Math.floor(Math.random() * randomProducts.length)
    ]

    this.products.push({
      id: Math.max(0, ...this.products.map(product => product.id)) + 1,
      ...random,
      isFavorite: false,
    })

    return this.getProducts()
  }
}