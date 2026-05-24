import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CusOrderHistory } from './cus-order-history';

describe('CusOrderHistory', () => {
  let component: CusOrderHistory;
  let fixture: ComponentFixture<CusOrderHistory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CusOrderHistory],
    }).compileComponents();

    fixture = TestBed.createComponent(CusOrderHistory);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
