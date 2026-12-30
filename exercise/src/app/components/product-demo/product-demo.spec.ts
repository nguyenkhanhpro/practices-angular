import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductDemo } from './product-demo';

describe('ProductDemo', () => {
  let component: ProductDemo;
  let fixture: ComponentFixture<ProductDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
