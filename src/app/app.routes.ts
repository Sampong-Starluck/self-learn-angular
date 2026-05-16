import { Routes } from '@angular/router';
import {Dashboard} from './pages/dashboard/dashboard';
import {Customer} from './pages/customer/customer';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard
  },
  {
    path: 'customer',
    component: Customer,
    loadChildren: () => import('./pages/customer/customer.routes')
  }
];
