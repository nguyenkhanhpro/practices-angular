import { Routes } from '@angular/router';
import {Hello} from './hello/hello';
import {Profile} from './profile/profile';
import {Counter} from './counter/counter';
import {Caculate} from './caculate/caculate';
import {ProductList} from './product-list/product-list';
import {ProductDetail} from './product-detail/product-detail';
import {LifecycleDemo} from './components/lifecycle-demo/lifecycle-demo';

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
  }
];
