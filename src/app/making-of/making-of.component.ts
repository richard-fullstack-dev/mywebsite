import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-making-of',
  templateUrl: './making-of.component.html',
  styleUrl: './making-of.component.sass'
})
export class MakingOfComponent {
  // Service: liefert die Texte der gewählten Sprache
  constructor(public language: LanguageService) { }
}