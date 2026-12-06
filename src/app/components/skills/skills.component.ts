import { Component } from '@angular/core';

import { technologies } from '../../../support/contents';
// import { technologies } from '../../support/contents';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.css'
})
export class SkillsComponent {
 skills: Array<any> = technologies
}
