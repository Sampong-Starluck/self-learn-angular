import { Routes } from '@angular/router';
import {Dashboard} from './pages/dashboard/dashboard';
import {Customer} from './pages/customer/customer';
import {customerRoutes} from './pages/customer/customer.routes';
import {Layout} from './layout/layout/layout';

// app.routes.ts
export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', component: Dashboard },
      {
        path: 'customer',
        children: customerRoutes, // no component here
      },
    ],
  },
];
