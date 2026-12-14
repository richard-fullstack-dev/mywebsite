import { Component } from '@angular/core';
import { ProjectService } from '../project.service';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrl: './customer.component.sass'
})
export class CustomerComponent {
  // Service: liefert die Kundenprojekte und die Texte der Sprache
  constructor(public service: ProjectService, public language: LanguageService) { }
}