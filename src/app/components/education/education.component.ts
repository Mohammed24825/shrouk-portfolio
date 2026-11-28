import { Component } from '@angular/core';
import { COURSES, EDUCATION, LANGUAGES } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-education',
  imports: [RevealDirective],
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
})
export class EducationComponent {
  education = EDUCATION;
  courses = COURSES;
  languages = LANGUAGES;
}