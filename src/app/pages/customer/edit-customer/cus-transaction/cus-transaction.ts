import { Component, effect, Input, OnChanges, signal, SimpleChanges } from '@angular/core';
import { Button } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { DataView } from 'primeng/dataview';
import { DatePipe, NgClass } from '@angular/common';
import { CusTrxService } from '@@services/customers/cus-trx.service';
import { Select } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { ProgressSpinner } from 'primeng/progressspinner';

@Component({
  selector: 'app-cus-transaction',
  imports: [Tag, DataView, FormsModule, DatePipe, ProgressSpinner],
  templateUrl: './cus-transaction.html',
  styleUrl: './cus-transaction.css',
})
export class CusTransaction {
  @Input() customerId!: number; // must have @ prefix
  @Input() load = false;

  // init model
  transactions = signal<CusTrxListModel[]>([]);
  isLoading = signal(true);
  trxInfo!: CusTransactionModel;

  rowsPerPage = 10;
  rowOptions = [
    { label: '5 / page', value: 5 },
    { label: '10 / page', value: 10 },
    { label: '25 / page', value: 25 },
  ];

  private severityMap: Record<string, 'success' | 'warn' | 'danger' | 'info' | 'secondary'> = {
    completed: 'success',
    pending: 'warn',
    failed: 'danger',
    refunded: 'info',
  };

  getSeverity(status: string): 'success' | 'warn' | 'danger' | 'info' | 'secondary' {
    return this.severityMap[status] ?? 'secondary';
  }

  private dataLoaded = false;

  constructor(private service: CusTrxService) {
    effect(() => {
      const id = this.customerId;
      const shouldLoad = this.load;
      if (id && shouldLoad && !this.dataLoaded) {
        this.dataLoaded = true; // ✅ prevents re-fetching on every tab switch
        this.fetchData(id);
      }
    });
  }

  fetchData(id: number): void {
    this.isLoading.set(true);
    this.service.getCustomerListByCustomer(id).subscribe({
      next: (data) => {
        this.transactions.set(data); // ✅ signal update triggers re-render
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false),
    });
  }
}
