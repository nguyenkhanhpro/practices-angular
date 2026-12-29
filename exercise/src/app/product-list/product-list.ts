import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {FormsModule} from '@angular/forms';
import {ProductItem} from '../product-item/product-item';

@Component({
  selector: 'app-product-list',
  imports: [FormsModule,ProductItem],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products = [
    {
      id: 1,
      name: 'iPhone 16',
      price: 20000000,
      quantity: 5
    },
    {
      id: 2,
      name: 'Samsung S25',
      price: 18000000,
      quantity: 0
    },
    {
      id: 3,
      name: 'MacBook Air M4',
      price: 25000000,
      quantity: 3
    }
  ];
  newName: string = '';
  newPrice: number = 0;
  newQuantity: number = 0;
  editId: number | null = null;
  addProduct() {
    const newProduct = {
      id: this.products.length + 1,
      name: this.newName,
      price: this.newPrice,
      quantity: this.newQuantity
    };
    this.products.push(newProduct);
    this.newName = '';
    this.newPrice = 0;
    this.newQuantity = 0;
  }
  handleDelete(id :number) {
    const index = this.products.findIndex((i) => i.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
    }
  }
  editProduct(id: number) {
    const index = this.products.findIndex(i => i.id === id);

    if (index !== -1) {
      this.editId = this.products[index].id;
      this.newName = this.products[index].name;
      this.newPrice = this.products[index].price;
      this.newQuantity = this.products[index].quantity;
    }
  }
  handleUpdate(id: number) {
    const index = this.products.findIndex((i) => i.id === id);
    if (index !== -1) {
      this.editId = this.products[index].id;
      this.newName = this.products[index].name;
      this.newPrice = this.products[index].price;
      this.newQuantity = this.products[index].quantity;
    }
  }
  updateProduct() {
    const index = this.products.findIndex(p => p.id === this.editId);

    if (index !== -1) {
      this.products[index].name = this.newName;
      this.products[index].price = this.newPrice;
      this.products[index].quantity = this.newQuantity;

      this.editId = null;
      this.newName = '';
      this.newPrice = 0;
      this.newQuantity = 0;
    }
  }
  cancelId() {
    const index = this.products.findIndex(p => p.id === this.editId);
    if (index !== -1) {
      this.editId = null;
      this.newName = "";
      this.newPrice = 0;
      this.newQuantity = 0;
    }
  }
  constructor(private router: Router) {}
  viewDetail(id: number, name: string) {
    this.router.navigate(['/products', id], {
      queryParams: {
        name: name
      }
    });
  }
}
