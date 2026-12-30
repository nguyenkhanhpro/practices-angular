import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './product-demo.html',
  styleUrl: './product-demo.css',
})
export class ProductDemo {
  productForm = new FormGroup({
    name: new FormControl(''),
    price: new FormControl(''),
    images: new FormArray([new FormControl('')]),
  });

  get images() {
    return this.productForm.controls.images;
  }
  addImage() {
    this.images.push(new FormControl(''));
  }
  removeImages(index: number) {
    this.images.removeAt(index);
  }
  submitForm() {
    console.log(this.productForm.value);
  }
}
