import { Routes } from '@angular/router';
import {Hello} from './hello/hello';
import {Profile} from './profile/profile';
import {Counter} from './counter/counter';
import {Caculate} from './caculate/caculate';
import {ProductList} from './product-list/product-list';
import {ProductDetail} from './product-detail/product-detail';
import {LifecycleDemo} from './components/lifecycle-demo/lifecycle-demo';
import { StudentInfo } from './components/student-info/student-info';
import { StudentDemo } from './components/student-demo/student-demo';
import { EmployeeDemo } from './components/employee-demo/employee-demo';
import { ProductDemo } from './components/product-demo/product-demo';
import { RxjsDemo } from './components/rxjs-demo/rxjs-demo';

export const routes: Routes = [
  {
    path : "hello", component : Hello
  },
  {
    path : "profile" , component: Profile
  },
  {
    path : "counter" , component: Counter
  },
  {
    path : "caculate" , component: Caculate
  },
  {
    path : "products" , component: ProductList
  },
  {
    path: 'products/:id',
    component: ProductDetail
  },
  {
    path: 'lifecycle-demo',
    component: LifecycleDemo
  },
  // {
  //   path: 'student-info',
  //   component: StudentInfo
  // }
  {
    path : 'student-demo',
    component : StudentDemo
  },
  {
    path : 'employee-demo',
    component : EmployeeDemo
  },
  {
    path : 'product-demo',
    component : ProductDemo
  },
  {
    path : 'rxjs-demo',
    component : RxjsDemo
  }
];
