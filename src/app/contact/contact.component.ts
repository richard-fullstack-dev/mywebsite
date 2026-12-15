import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.sass'
})
export class ContactComponent {
  // Service: liefert die Texte der gewählten Sprache
  constructor(public language: LanguageService) { }
}