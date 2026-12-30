import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentDemo } from './student-demo';

describe('StudentDemo', () => {
  let component: StudentDemo;
  let fixture: ComponentFixture<StudentDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
