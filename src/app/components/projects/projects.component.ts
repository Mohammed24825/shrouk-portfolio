import { Component, HostListener, computed, effect, signal } from '@angular/core';
import { ABILITIES, INDUSTRIES, PR_CASE, PROJECTS, Project } from '../../data/projects.data';
import { ROLES } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

type Tab = 'content' | 'pr';

@Component({
  selector: 'app-projects',
  imports: [RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
  /* data */
  abilities = ABILITIES;
  industries = INDUSTRIES;
  pr = PR_CASE;
  cvContent = ROLES.find((r) => r.id === 'creator')!.cv;
  cvPr = ROLES.find((r) => r.id === 'pr')!.cv;

  brands = PROJECTS.length;
  totalPosts = PROJECTS.reduce((n, p) => n + p.posts.length, 0);
  totalIndustries = new Set(PROJECTS.map((p) => p.industry)).size;

  /* ui state */
  tab = signal<Tab>('content');
  filter = signal('All');
  active = signal<Project | null>(null);
  zoom = signal<number | null>(null); // index of the design open in the viewer

  shown = computed(() =>
    this.filter() === 'All' ? PROJECTS : PROJECTS.filter((p) => p.industry === this.filter()),
  );

  zoomSrc = computed(() => {
    const p = this.active();
    const i = this.zoom();
    return p && i !== null ? p.posts[i].image : null;
  });

  private startX = 0;

  constructor() {
    // stop the page from scrolling behind the open window
    effect((onCleanup) => {
      document.body.classList.toggle('modal-open', this.active() !== null);
      onCleanup(() => document.body.classList.remove('modal-open'));
    });
  }

  count(industry: string) {
    return industry === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.industry === industry).length;
  }

  open(p: Project) {
    this.active.set(p);
  }

  close() {
    this.zoom.set(null);
    this.active.set(null);
  }

  next() {
    const p = this.active();
    const i = this.zoom();
    if (!p || i === null) return;
    this.zoom.set((i + 1) % p.posts.length);
  }

  prev() {
    const p = this.active();
    const i = this.zoom();
    if (!p || i === null) return;
    this.zoom.set((i - 1 + p.posts.length) % p.posts.length);
  }

  swipeStart(e: PointerEvent) {
    this.startX = e.clientX;
  }

  swipeEnd(e: PointerEvent) {
    const dx = e.clientX - this.startX;
    if (Math.abs(dx) > 50) dx < 0 ? this.next() : this.prev();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(e: KeyboardEvent) {
    if (this.active() === null) return;

    if (e.key === 'Escape') {
      if (this.zoom() !== null) this.zoom.set(null);
      else this.close();
    } else if (this.zoom() !== null) {
      if (e.key === 'ArrowRight') this.next();
      if (e.key === 'ArrowLeft') this.prev();
    }
  }
}