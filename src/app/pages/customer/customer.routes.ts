import {Routes} from '@angular/router';
import {Customer} from './customer';

// customer.routes.ts
export const customerRoutes: Routes = [
  {
    path: '',
    component: Customer,
  },
  {
    path: 'edit-customer/:id',
    loadComponent: () =>
      import('./edit-customer/edit-customer').then((m) => m.EditCustomer),
  },
];

