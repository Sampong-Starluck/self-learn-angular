import {Component, OnInit, signal} from '@angular/core';
import {PrimeNG} from 'primeng/config';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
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
