import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { StateService } from '../../services/state.service';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  state = inject(StateService);
  theme = inject(ThemeService);

  scrolled = signal(false);
  menuOpen = signal(false);
  cvHref = computed(() => this.state.currentRole().cv);

  links = [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }
}