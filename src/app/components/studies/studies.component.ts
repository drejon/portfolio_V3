import { Component } from '@angular/core';

import { studies } from '../../../support/contents';


@Component({
  selector: 'app-studies',
  standalone: true,
  imports: [],
  templateUrl: './studies.component.html',
  styleUrl: './studies.component.css'
})
export class StudiesComponent {
  studies: Array<any> = studies
}
