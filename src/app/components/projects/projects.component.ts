import { Component, HostListener, effect, signal } from '@angular/core';
import { PROJECTS, Project } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  projects = PROJECTS;
  active = signal<Project | null>(null);
  zoom = signal<string | null>(null);

  constructor() {
    // stop the page from scrolling behind the open window
    effect((onCleanup) => {
      document.body.classList.toggle('modal-open', this.active() !== null);
      onCleanup(() => document.body.classList.remove('modal-open'));
    });
  }

  @HostListener('document:keydown.escape')
  onEsc() {
    if (this.zoom()) this.zoom.set(null);
    else this.active.set(null);
  }
}