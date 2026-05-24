import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CusTransaction } from './cus-transaction';

describe('CusTransaction', () => {
  let component: CusTransaction;
  let fixture: ComponentFixture<CusTransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CusTransaction],
    }).compileComponents();

    fixture = TestBed.createComponent(CusTransaction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
