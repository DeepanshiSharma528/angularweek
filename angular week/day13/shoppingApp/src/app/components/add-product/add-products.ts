import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product-services';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-add-products',
  templateUrl: './add-products.html',
  styleUrls: ['./add-products.css'],
  imports: [FormsModule]
})
export class AddProduct {
  product: Product = {
    _id: 0,
    pName: '',
    pPrice: 0,
    pBrand: '',
    pIsInStock: false
  };

  constructor(private productService:ProductService ) {}

  add(): void {
    this.productService.addProduct(this.product).subscribe(() => {
      alert('Product added successfully');
    });
  }
}