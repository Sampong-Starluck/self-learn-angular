import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Button } from 'primeng/button';
import { Fieldset } from 'primeng/fieldset';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputText } from 'primeng/inputtext';
import { InputGroup } from 'primeng/inputgroup';
import { InputGroupAddon } from 'primeng/inputgroupaddon';
import { Textarea } from 'primeng/textarea';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primeng/tabs';
import { CusTransaction } from './cus-transaction/cus-transaction';
import { CusOrderHistory } from './cus-order-history/cus-order-history';
import { NgComponentOutlet } from '@angular/common';
import { TabsListModel } from '@@models/navigator-menu/tabs-list.model';
import { Subject, takeUntil } from 'rxjs';
import { CustomerService } from '@@services/customers/cusrtomer.service';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';

@Component({
  selector: 'app-edit-customer',
  imports: [
    Button,
    Fieldset,
    ReactiveFormsModule,
    InputText,
    InputGroup,
    InputGroupAddon,
    Textarea,
    Tabs,
    TabList,
    Tab,
    TabPanels,
    TabPanel,
    NgComponentOutlet,
    Select,
    DatePicker,
  ],
  templateUrl: './edit-customer.html',
  styleUrl: './edit-customer.css',
})
export class EditCustomer implements OnInit, OnDestroy {
  today = new Date();
  customerId = signal<number | null>(null);
  form!: FormGroup;
  tabs = signal<TabsListModel[]>([]);
  isFormLoading = signal(false);
  isSaving = signal(false);
  activeTabValue = signal<string>('0');

  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private customerService: CustomerService, // inject your service
  ) {}

  ngOnInit(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe((params) => {
      const id = +params['id'];
      this.customerId.set(id);
      this.initForm();
      this.initTabs(id);
      this.loadCustomerForm(id); // only load form + nothing else
    });
  }

  private initForm(): void {
    this.form = this.fb.group({
      givenName: ['', [Validators.required, Validators.maxLength(100)]],
      familyName: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      dateOfBirth: [null, [Validators.required]], // ✅ date picker
      gender: ['', [Validators.required]], // ✅ dropdown
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\+?[\d\s\-()\u200B]{7,20}$/)]],
      address: ['', [Validators.required, Validators.maxLength(255)]],
    });
  }

  genderOptions = [
    { label: 'Male', value: 'male' },
    { label: 'Female', value: 'female' },
    { label: 'Other', value: 'other' },
  ];

  private initTabs(id: number): void {
    this.tabs.set([
      {
        title: 'Transactions',
        value: '0',
        content: CusTransaction,
        inputs: { customerId: id, load: true },
        loaded: true,
        key: 1,
      },
      {
        title: 'Order History',
        value: '1',
        content: CusOrderHistory,
        inputs: { customerId: id, load: false },
        loaded: false,
        key: 2,
      },
    ]);
  }

  private loadCustomerForm(id: number): void {
    this.isFormLoading.set(true);
    this.customerService
      .getCustomer(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (customer) => {
          this.form.patchValue({
            ...customer,
            dateOfBirth: new Date(customer.dateOfBirth),
          });
          this.isFormLoading.set(false);
        },
        error: () => {
          this.isFormLoading.set(false);
          // handle error (toast, etc.)
        },
      });
  }

  onTabChange(value: string | number | undefined): void {
    if (value === undefined) return;
    const strValue = String(value);
    this.activeTabValue.set(strValue);

    const index = this.tabs().findIndex((t) => t.value === strValue);
    if (index !== -1) {
      this.tabs.update((tabs) =>
        tabs.map((tab, i) =>
          i === index
            ? {
                ...tab,
                inputs: { ...tab.inputs, load: true },
                loaded: true,
                key: Date.now(), // ✅ always new key = always recreate component
              }
            : tab,
        ),
      );
    }
  }

  get f() {
    return this.form.controls;
  }

  isInvalid(field: string): boolean {
    const ctrl = this.form.get(field);
    return !!(ctrl?.invalid && ctrl.touched);
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.isSaving.set(true);
    const payload: Omit<CustomerBasicModel, 'id'> = {
      ...this.form.value,
      dateOfBirth: new Date(this.form.value.dateOfBirth).getTime(),
    };
    this.customerService
      .updateCustomer(this.customerId()!, payload)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.isSaving.set(false);
          this.returnToList();
        },
        error: () => {
          this.isSaving.set(false);
          // handle error
        },
      });
  }

  onReset(): void {
    this.form.reset();
  }

  returnToList(): void {
    this.router.navigate(['../..'], { relativeTo: this.route }).then();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
