import { Component } from '@angular/core';

import { projects } from '../../../support/contents';
// import { projects } from '../../support/contents';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.css'
})
export class ProjectsComponent {
  projects: Array<any> = projects
}
