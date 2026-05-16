import { Component } from '@angular/core';
import {Menubar} from 'primeng/menubar';
import {MenuItem} from 'primeng/api';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [
    Menubar,
    RouterOutlet
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
  items: MenuItem[]=[
    {
      label: 'Dashboard',
      icon: 'pi pi-dashboard',
      routerLink: ['/']
    },
    {
      label: 'Customers',
      icon: 'pi pi-users',
      routerLink: ['/customer']
    },
    {
      label: 'Products',
      icon: 'pi pi-box',
      items: [
        { label: 'Electronics', routerLink: ['/products/electronics'] },
        { label: 'Clothing', routerLink: ['/products/clothing'] }
      ]
    },
    {
      label: 'Contact',
      icon: 'pi pi-envelope',
      routerLink: ['/contact']
    }
  ];
}
