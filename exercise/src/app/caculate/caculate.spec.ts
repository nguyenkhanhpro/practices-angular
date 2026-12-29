import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Caculate } from './caculate';

describe('Caculate', () => {
  let component: Caculate;
  let fixture: ComponentFixture<Caculate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Caculate],
    }).compileComponents();

    fixture = TestBed.createComponent(Caculate);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
