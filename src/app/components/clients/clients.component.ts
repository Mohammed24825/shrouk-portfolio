import { Component } from '@angular/core';
import { CLIENTS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-clients',
  imports: [RevealDirective],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
})
export class ClientsComponent {
  clients = CLIENTS;
  loop = [0, 1]; // the list is shown twice so the strip never ends
}