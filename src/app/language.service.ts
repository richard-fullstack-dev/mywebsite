import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {

  // Sprache: aus dem localStorage, sonst Deutsch
  lang: string = localStorage.getItem('lang') ?? 'de';

  // Alle Texte der Seite in drei Sprachen
  texts: any = {
    de: {
      createdBy: 'Erstellt von',

      navHome: 'Home',
      navProjects: 'Projekte',
      navContact: 'Kontakt',
      themeLight: 'Hell',
      themeDark: 'Dunkel',

      homeTitle: 'Hallo, ich bin Richard',
      homeSubtitle: 'Junior Frontend Entwickler · Java-Backend-Ausbildung bis 05/2027',
      homeIntro: 'Ich lebe seit 2017 in Österreich (Fehring). Seit 2025 beschäftige ich mich mit Frontend-Entwicklung. Jetzt lerne ich Java-Backend-Entwicklung.',
      viewProjects: 'Projekte ansehen',
      frontend: 'Frontend',
      backend: 'Backend',
      backendSoon: 'Bald verfügbar. Ich lerne gerade Java-Backend-Entwicklung (bis 05/2027).',

      projectsTitle: 'Meine Projekte',
      movieDescription: 'Mit der App kann man Filme bewerten und verwalten. Alle Filme stehen in einer Tabelle. Man gibt Name, Note von 1 bis 10 und einen Text ab und sieht den Durchschnitt. Neue Filme kann man hinzufügen, als Admin kann man Filme ohne Cover löschen. Die Sprache kann gewechselt werden (DE, EN, HU).',

      impressum: 'Impressum'
    },

    en: {
      createdBy: 'Created by',

      navHome: 'Home',
      navProjects: 'Projects',
      navContact: 'Contact',
      themeLight: 'Light',
      themeDark: 'Dark',

      homeTitle: 'Hello, I am Richard',
      homeSubtitle: 'Junior Frontend Developer · Java backend training until 05/2027',
      homeIntro: 'I have lived in Austria (Fehring) since 2017. Since 2025 I have been working on frontend development. Now I am learning Java backend development.',
      viewProjects: 'View projects',
      frontend: 'Frontend',
      backend: 'Backend',
      backendSoon: 'Coming soon. I am currently learning Java backend development (until 05/2027).',

      projectsTitle: 'My projects',
      movieDescription: 'With the app you can rate and manage movies. All movies are in one table. You enter a name, a score from 1 to 10 and a text, and you see the average. You can add new movies, and as admin you can delete movies without a cover. The language can be changed (DE, EN, HU).',

      impressum: 'Legal notice'
    },

    hu: {
      createdBy: 'Készítette:',

      navHome: 'Főoldal',
      navProjects: 'Projektek',
      navContact: 'Kapcsolat',
      themeLight: 'Világos',
      themeDark: 'Sötét',

      homeTitle: 'Szia, Richard vagyok',
      homeSubtitle: 'Junior frontend fejlesztő · Java backend képzés 2027. májusig',
      homeIntro: '2017 óta élek Ausztriában (Fehring). 2025 óta foglalkozom frontend fejlesztéssel. Most Java backend fejlesztést tanulok.',
      viewProjects: 'Projektek megtekintése',
      frontend: 'Frontend',
      backend: 'Backend',
      backendSoon: 'Hamarosan elérhető. Jelenleg Java backend fejlesztést tanulok (2027. májusig).',

      projectsTitle: 'Projektjeim',
      movieDescription: 'Az alkalmazással filmeket lehet értékelni és kezelni. Minden film egy táblázatban van. Megadod a neved, egy 1 és 10 közötti pontszámot és egy szöveget, és látod az átlagot. Új filmeket lehet hozzáadni, adminként a borító nélküli filmeket törölni lehet. A nyelv váltható (DE, EN, HU).',

      impressum: 'Impresszum'
    }
  };

  // Aktuelle Texte; any, weil der Schlüssel im Template steht
  get t(): any {
    return this.texts[this.lang];
  }

  // Sprache wechseln und speichern
  setLang(lang: string) {
    this.lang = lang;
    localStorage.setItem('lang', lang);
  }

  constructor() { }
}