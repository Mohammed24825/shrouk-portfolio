import { Component } from '@angular/core';
import { CLIENTS } from '../../data/portfolio.data';
import { PROJECTS } from '../../data/projects.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-clients',
  imports: [RevealDirective],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
})
export class ClientsComponent {
  clients = CLIENTS;
  brands = CLIENTS.length;
  projects = PROJECTS.length;
  designs = PROJECTS.reduce((n, p) => n + p.posts.length, 0);

  /* two rows going in opposite directions; each list is shown twice so the loop never ends */
  rows = [
    { items: CLIENTS, reverse: false },
    { items: [...CLIENTS].reverse(), reverse: true },
  ];
  loop = [0, 1];
}