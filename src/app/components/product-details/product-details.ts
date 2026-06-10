import { Component, signal } from '@angular/core';
import { ProductApiService } from '../../services/product.service';
import { ActivatedRoute } from '@angular/router';
import { ProductDetailModel } from '../../models/product-detail.model';

import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {
  currentProduct = signal<ProductDetailModel>(new ProductDetailModel());
  constructor(private productApiService: ProductApiService, private route: ActivatedRoute) {
    const productId = this.route.snapshot.paramMap.get("id");
    if (productId) {
      this.productApiService.getSingleProductApiCall(productId).subscribe({
        next: (response: any) => {
          console.log("product details: ", response);
          const mappedProduct = new ProductDetailModel(
            response.id,
            response.title,
            response.description,
            response.category,
            response.price,
            response.discountPercentage,
            response.rating,
            response.stock,
            response.tags,
            response.brand,
            response.sku,
            response.weight,
            response.dimensions,
            response.warrantyInformation,
            response.shippingInformation,
            response.availabilityStatus,
            response.reviews,
            response.returnPolicy,
            response.minimumOrderQuantity,
            response.thumbnail
          )
          this.currentProduct.set(mappedProduct);
        }
      })
    }
  }
}
