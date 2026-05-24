import {Component, computed, effect, inject, OnInit, signal} from '@angular/core';
import {Panel} from 'primeng/panel';
import {FormControl, FormsModule, ReactiveFormsModule} from '@angular/forms';
import {debounceTime, distinctUntilChanged} from 'rxjs';
import {CommonModule, DatePipe} from '@angular/common';
import {Paginator} from 'primeng/paginator';
import {Router} from '@angular/router';

@Component({
  selector: 'app-customer',
  imports: [
    Panel,
    ReactiveFormsModule,
    FormsModule,
    DatePipe,
    Paginator,
    CommonModule
  ],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer implements OnInit {

  // Signals
  items = signal<CustomerListModel[]>([]);
  totalRecords = signal(0);
  loading = signal(false);

  // Pagination
  rows = signal(10);
  first = signal(0);

  // Search & Filter
  searchControl = new FormControl('');
  statusFilter = signal<string | null>(null);
  // categoryFilter = signal<string | null>(null);

  // Computed filtered items
  filteredItems = computed(() => {
    const allItems = this.items();
    const search = this.searchControl.value?.toLowerCase() || '';
    const status = this.statusFilter();
    // const category = this.categoryFilter();

    return allItems.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search) ||
        item.email.toLowerCase().includes(search);
      const matchesStatus = !status || item.status === status;

      return matchesSearch && matchesStatus;
    });
  });

  // Paginated items
  paginatedItems = computed(() => {
    const filtered = this.filteredItems();
    const pageStart = this.first();
    const pageEnd = pageStart + this.rows();
    return filtered.slice(pageStart, pageEnd);
  });

  // Total records for paginator
  displayTotalRecords = computed(() => this.filteredItems().length);

  statusOptions = signal([
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Pending', value: 'pending' },
  ]);

  // categoryOptions = signal([
  //   { label: 'Development', value: 'dev' },
  //   { label: 'Design', value: 'design' },
  //   { label: 'Marketing', value: 'marketing' },
  // ]);

  // Router
  private router = inject(Router);
  // private route = inject(ActivatedRoute);
  constructor() {
    // Watch search input with debounce
    effect(() => {
      this.searchControl.valueChanges
        .pipe(debounceTime(300), distinctUntilChanged())
        .subscribe(() => {
          this.first.set(0); // Reset pagination on search
        });
    });
  }

  ngOnInit() {
    this.loadItems();
  }

  loadItems() {
    this.loading.set(true);
    // Simulate API call
    setTimeout(() => {
      const mockData: CustomerListModel[] = Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        name: `User ${i + 1}`,
        email: `user${i + 1}@example.com`,
        refNo: `C12345678`,
        status: ['active', 'inactive', 'pending'][i % 3] as any,
        createdAt: new Date(Date.now() - Math.random() * 10000000000),
      }));

      this.items.set(mockData);
      this.totalRecords.set(mockData.length);
      this.loading.set(false);
    }, 500);
  }

  onPageChange(event: any) {
    this.first.set(event.first);
    this.rows.set(event.rows);
  }

  clearFilters() {
    this.searchControl.setValue('');
    this.statusFilter.set(null);
    // this.categoryFilter.set(null);
    this.first.set(0);
  }

  getStatusClass(status: string): string {
    const classes = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      pending: 'bg-yellow-100 text-yellow-800',
    };
    return classes[status as keyof typeof classes] || '';
  }

  onStatusFilterChange(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.statusFilter.set(value || null);
  }

  onEdit(item: CustomerListModel) {
    this.router.navigate([`/customer/edit-customer`, item.id])
      .then(r => console.log("call"));
  }

  onDelete(item: CustomerListModel) {
    console.log(item);
    // this.confirmationService.confirm({
    //   message: `Are you sure you want to delete ${item.name}?`,
    //   header: 'Confirm Delete',
    //   icon: 'pi pi-exclamation-triangle',
    //   accept: () => {
    //     const currentItems = this.items();
    //     this.items.set(currentItems.filter((i) => i.id !== item.id));
    //     this.messageService.add({
    //       severity: 'success',
    //       summary: 'Success',
    //       detail: 'User deleted successfully',
    //       life: 3000,
    //     });
    //   },
    // });
  }

  // onCategoryFilterChange(event: Event) {
  //   const value = (event.target as HTMLSelectElement).value;
  //   this.categoryFilter.set(value || null);
  // }

  protected readonly Math = Math;
}
