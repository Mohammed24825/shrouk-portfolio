import { Component } from '@angular/core';
import { ABOUT, EXPERIENCE, PROFILE, SKILL_GROUPS } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  about = ABOUT;
  profile = PROFILE;
  experience = EXPERIENCE;
  groups = SKILL_GROUPS;
}