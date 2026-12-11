import { Component } from '@angular/core';
import { ProjectService } from '../project.service';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.sass'
})
export class ProjectsComponent {
  // Service: liefert die Liste der Projekte und die Texte der Sprache
  constructor(public service: ProjectService, public language: LanguageService) { }
}