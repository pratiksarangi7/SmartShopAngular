import { Component, signal } from '@angular/core';
import { ProductModel } from '../../models/product.model';
import { ProductApiService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductDetailModel } from '../../models/product-detail.model';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products = signal<ProductModel[]>([]);
  currentProduct = signal<ProductDetailModel>(new ProductDetailModel());

  constructor(private productApiService: ProductApiService) {
    this.productApiService.getAllProductsApiCall().subscribe({
      next: (response: any) => {
        const fetchedProducts = (response.products || []).map((p: any) => {
          return new ProductModel(
            p.title || '',
            p.description || '',
            p.price || 0,
            p.thumbnail || '',
            p.stock || 0,
            p.id || 0
          );
        });
        this.products.set(fetchedProducts);
      },
      error: (error) => console.log('Error fetching products:', error),
    });
  }
  
}

