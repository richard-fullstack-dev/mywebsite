import { Component } from '@angular/core';
import { LanguageService } from '../language.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.sass'
})
export class NavbarComponent {

  // Anzeige: true = dunkles Theme ist aktiv
  isDark: boolean = false

  // Beim Start das gespeicherte Theme laden; der Service liefert die Texte
  constructor(public language: LanguageService) {
    this.getTheme()
  }

  // Theme aus dem localStorage lesen
  getTheme(): void {
    let currentTheme = localStorage.getItem("theme") ?? "light"
    this.setTheme(currentTheme)
  }

  // Theme speichern und auf der Seite setzen
  setTheme(theme: string): void {
    localStorage.setItem("theme", theme)
    document.body.setAttribute("data-bs-theme", theme)
    this.isDark = theme === "dark"
  }

  // Zwischen hell und dunkel wechseln
  themeSwitch(): void {
    let currentTheme = localStorage.getItem("theme")
    currentTheme === "light" ? this.setTheme("dark") : this.setTheme("light")
  }
}