import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

const MOCK_CUSTOMERS: CustomerBasicModel[] = [
  {
    id: 1,
    givenName: 'Sophea',
    familyName: 'Chan',
    email: 'sophea.chan@example.com',
    dateOfBirth: 946684800000,
    gender: 'female',           // ✅
    phoneNumber: '+85512345678',
    address: 'Phnom Penh, Cambodia',
  },
  {
    id: 2,
    givenName: 'Dara',
    familyName: 'Kim',
    email: 'dara.kim@example.com',
    dateOfBirth: 852076800000,
    gender: 'male',             // ✅
    phoneNumber: '+85598765432',
    address: 'Siem Reap, Cambodia',
  },
  {
    id: 3,
    givenName: 'Bopha',
    familyName: 'Sok',
    email: 'bopha.sok@example.com',
    dateOfBirth: 820540800000,
    gender: 'female',           // ✅
    phoneNumber: '+85511223344',
    address: 'Battambang, Cambodia',
  },
];

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private simulateDelay = 500; // ms — simulates network latency

  getCustomers(): Observable<CustomerBasicModel[]> {
    return of(MOCK_CUSTOMERS).pipe(delay(this.simulateDelay));
  }

  getCustomer(id: number): Observable<CustomerBasicModel> {
    const customer = MOCK_CUSTOMERS.find((c) => c.id === id);
    if (!customer) {
      return throwError(() => new Error(`Customer with id ${id} not found`));
    }
    return of(customer).pipe(delay(this.simulateDelay));
  }

  updateCustomer(
    id: number,
    payload: Omit<CustomerBasicModel, 'id'>,
  ): Observable<CustomerBasicModel> {
    const index = MOCK_CUSTOMERS.findIndex((c) => c.id === id);
    if (index === -1) {
      return throwError(() => new Error(`Customer with id ${id} not found`));
    }
    MOCK_CUSTOMERS[index] = { id, ...payload };
    return of(MOCK_CUSTOMERS[index]).pipe(delay(this.simulateDelay));
  }

  createCustomer(payload: Omit<CustomerBasicModel, 'id'>): Observable<CustomerBasicModel> {
    const newCustomer: CustomerBasicModel = {
      id: MOCK_CUSTOMERS.length + 1,
      ...payload,
    };
    MOCK_CUSTOMERS.push(newCustomer);
    return of(newCustomer).pipe(delay(this.simulateDelay));
  }

  deleteCustomer(id: number): Observable<void> {
    const index = MOCK_CUSTOMERS.findIndex((c) => c.id === id);
    if (index === -1) {
      return throwError(() => new Error(`Customer with id ${id} not found`));
    }
    MOCK_CUSTOMERS.splice(index, 1);
    return of(void 0).pipe(delay(this.simulateDelay));
  }
}
