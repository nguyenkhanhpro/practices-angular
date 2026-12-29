import {Component, Input, Output, EventEmitter} from '@angular/core';


@Component({
  selector: 'app-product-item',
  imports: [],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem {
  @Input() id : number = 0;
  @Input() name : string = '';
  @Input() price : number = 0;
  @Input() quantity : number = 0;

  @Output() delete = new EventEmitter<number>();
  @Output() update = new EventEmitter<number>();

  deleteProduct (id: number) {
    this.delete.emit(this.id);
  }
  editProduct (id: number) {
    this.update.emit(this.id);
  }
}
