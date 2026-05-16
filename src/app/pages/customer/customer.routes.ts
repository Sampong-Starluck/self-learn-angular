import {Routes} from '@angular/router';
import {Customer} from './customer';

export const customerRoutes: Routes = [
  {
    path: ':id/edit',
    loadComponent: () => import('./edit-customer/edit-customer'),
  }
]
