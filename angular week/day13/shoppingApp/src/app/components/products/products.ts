import { Component, OnInit } from '@angular/core';
import { NgFor, NgIf, CommonModule, JsonPipe } from '@angular/common';
import { Product, ProductService } from '../../services/product-services';


@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.html',
  styleUrls: ['./products.css'],
  imports: [CommonModule, NgFor, NgIf, JsonPipe]
})
export class Products implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      console.log('Fetched products:', data);
      this.products = data;
    });
  }
}