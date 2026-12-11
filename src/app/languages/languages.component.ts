import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-languages',
  templateUrl: './languages.component.html',
  styleUrl: './languages.component.sass'
})
export class LanguagesComponent {

  // Service: liefert die Texte und die gewählte Sprache
  constructor(public language: LanguageService) { }
}