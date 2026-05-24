import { Component, effect, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-cus-order-history',
  imports: [],
  templateUrl: './cus-order-history.html',
  styleUrl: './cus-order-history.css',
})
export class CusOrderHistory {
  @Input() customerId!: number; // must have @ prefix
  @Input() load = false;

  private dataLoaded = false; // ✅ survives signal changes

  constructor() {
    effect(() => {
      const id = this.customerId;
      const shouldLoad = this.load;
      if (id && shouldLoad && !this.dataLoaded) {
        this.dataLoaded = true; // ✅ prevents re-fetching on every tab switch
        this.fetchData(id);
      }
    });
  }

  fetchData(id: number) {
    console.log('fetchData:', id);
  }
}
