import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-lifecycle-demo',
  standalone: true,
  templateUrl: './lifecycle-demo.html',
  styleUrl: './lifecycle-demo.css'
})
export class LifecycleDemo implements OnInit, OnDestroy {

  constructor() {
    console.log('1. Constructor');
  }

  ngOnInit() {
    console.log('2. ngOnInit');
  }

  ngOnDestroy() {
    console.log('3. ngOnDestroy');
  }
}
