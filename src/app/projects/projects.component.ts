import { Component } from '@angular/core';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.sass'
})
export class ProjectsComponent {
  // Service: liefert die Liste der Projekte
  constructor(public service: ProjectService) { }
}
