import { Component } from '@angular/core';

import { experience } from '../../../support/contents';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.css'
})
export class ExperienceComponent {
  experience: Array<any> = experience
}
