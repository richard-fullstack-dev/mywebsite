import { Component } from '@angular/core';
import { ProjectService } from '../project.service';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.sass'
})
export class HomeComponent {

  // Service: liefert die Liste der Projekte und die Texte der Sprache
  constructor(public service: ProjectService, public language: LanguageService) { }
}