import {Component, OnInit, signal} from '@angular/core';
import {PrimeNG} from 'primeng/config';
import {Layout} from './layout/layout/layout';

@Component({
  selector: 'app-root',
  imports: [Layout],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  constructor(private primeng: PrimeNG) { }

  ngOnInit(): void {
    this.primeng.ripple.set(true)
  }
  protected readonly title = signal('sample');

}
