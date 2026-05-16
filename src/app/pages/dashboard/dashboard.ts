import {Component, OnInit} from '@angular/core';
import {Panel} from 'primeng/panel';
import {Card} from 'primeng/card';

@Component({
  selector: 'app-dashboard',
  imports: [
    Panel,
    Card
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  infoList: InfoModel[] = [];
  ngOnInit(): void {
    this.infoList = [
      {
        id: 1,
        name: "User",
        count: 200
      },
      {
        id: 2,
        name: "Customer",
        count: 300
      },
      {
        id: 3,
        name: "Products",
        count: 400
      },
      {
        id: 4,
        name: "Employee",
        count: 600
      }
    ];
  }

  listBestEmployees = (): Top_employeeModel[] => {
    return [
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      },
      {
        id: 1,
        name: "Simon",
        saleCount: 200,
        profit: 1000,
      }
    ]
  }
}
