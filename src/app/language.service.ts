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

      // Kundenaufträge: Texte für die neue Seite
      navCustomer: 'Kundenaufträge',
      customerTitle: 'Meine Kundenaufträge',
      customerIntro: 'Das ist meine erste fertige Webseite für ein echtes Unternehmen: das Nagelstudio Lunulanails in Gleisdorf. Ich habe die Seite kostenlos als Referenzprojekt gemacht, nach der genauen Beschreibung und den Wünschen von Diana, der Inhaberin. Texte und Fotos sind von Diana. Sie hat der Nutzung zugestimmt.',
      customerStepsTitle: 'Wie die Seite entstand',
      customerSteps: [
        'Jedes Thema hatte einen eigenen Branch und jede kleine Änderung einen eigenen Commit.',
        'Alle Änderungen kamen mit einem Pull Request in den Branch main.',
        'Ich habe nur von main veröffentlicht, mit Firebase Hosting.',
        'Ich habe nur Techniken aus meinem Frontend-Kurs benutzt.'
      ],
      customerReadme: 'Mehr dazu in der README auf GitHub',
      customerAiTitle: 'Wo ich KI genutzt habe',
      customerAi: 'Die KI hat die Fotos für die Seite zugeschnitten und mit dem Logo versehen und meine Screenshots auf gleiche Größe zugeschnitten. Sie hat außerdem die handgeschriebene Preisnotiz von Diana gelesen und Vorschläge für Code und Texte gemacht. Ich habe alles eingefügt, im Browser geprüft und selbst committet, gepusht und gemergt. Layout, Farben und Reihenfolge kommen von mir.',

      // Hinweis: zeigt, dass die Knöpfe anklickbar sind
      customerHint: 'Klicke auf die Knöpfe für mehr Details.',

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

      // Kundenaufträge: Texte für die neue Seite
      navCustomer: 'Client work',
      customerTitle: 'My client work',
      customerIntro: 'This is my first finished website for a real business: the nail studio Lunulanails in Gleisdorf. I made the site for free as a reference project, based on the exact description and wishes of Diana, the owner. Texts and photos are from Diana. She agreed to their use.',
      customerStepsTitle: 'How the site was made',
      customerSteps: [
        'Every topic had its own branch and every small change its own commit.',
        'All changes went into the main branch with a pull request.',
        'I only published from main, with Firebase Hosting.',
        'I only used techniques from my frontend course.'
      ],
      customerReadme: 'More in the README on GitHub',
      customerAiTitle: 'Where I used AI',
      customerAi: 'The AI cropped the photos for the site and added the logo, and cropped my screenshots to the same size. It also read the handwritten price note from Diana and made suggestions for code and texts. I pasted everything in, checked it in the browser and committed, pushed and merged it myself. Layout, colors and order are from me.',

      // Hinweis: zeigt, dass die Knöpfe anklickbar sind
      customerHint: 'Click the buttons for more details.',

      impressum: 'Legal notice'
    },

    hu: {
      createdBy: 'Készítette:',

      navHome: 'Főoldal',
      navProjects: 'Projektek',
      navContact: 'Kapcsolat',
      themeLight: 'Világos',
      themeDark: 'Sötét',

      homeTitle: 'Üdv, Richárd vagyok',
      homeSubtitle: 'Junior frontend fejlesztő · Java backend képzés 2027. májusig',
      homeIntro: '2017 óta élek Ausztriában (Fehring). 2025 óta foglalkozom frontend fejlesztéssel. Most Java backend fejlesztést tanulok.',
      viewProjects: 'Projektek megtekintése',
      frontend: 'Frontend',
      backend: 'Backend',
      backendSoon: 'Hamarosan elérhető. Jelenleg Java backend fejlesztést tanulok (2027. májusig).',

      projectsTitle: 'Projektjeim',
      movieDescription: 'Az alkalmazással filmeket lehet értékelni és kezelni. Minden film egy táblázatban van. Megadod a neved, egy 1 és 10 közötti pontszámot és egy szöveget, és látod az átlagot. Új filmeket lehet hozzáadni, adminként a borító nélküli filmeket törölni lehet. A nyelv váltható (DE, EN, HU).',

      // Kundenaufträge: Texte für die neue Seite
      navCustomer: 'Megrendelések',
      customerTitle: 'Megrendeléseim',
      customerIntro: 'Ez az első kész weboldalam egy valódi vállalkozásnak: a gleisdorfi Lunulanails körömstúdiónak. Ingyen, referenciamunkaként készítettem, a tulajdonos, Diana pontos leírása és kérései alapján. A szövegek és a fotók Dianától származnak, a használatukhoz hozzájárult.',
      customerStepsTitle: 'Hogyan készült az oldal',
      customerSteps: [
        'Minden témának saját ága, minden kis változtatásnak saját commitja volt.',
        'Minden változtatás Pull Requesttel került a main ágba.',
        'Csak a main ágból tettem közzé, Firebase Hostinggal.',
        'Csak a frontend tanfolyamon tanult technikákat használtam.'
      ],
      customerReadme: 'Bővebben a README-ben a GitHubon',
      customerAiTitle: 'Hol használtam MI-t',
      customerAi: 'Az MI a weboldal fotóit körbevágta és ellátta a logóval, a képernyőképeimet pedig egyforma méretűre vágta. Elolvasta Diana kézzel írt árjegyzékét is, és javaslatokat tett a kódhoz és a szövegekhez. Mindent én illesztettem be, a böngészőben ellenőriztem, és magam commitoltam, pusholtam és mergeltem. Az elrendezés, a színek és a sorrend tőlem származik.',

      // Hinweis: zeigt, dass die Knöpfe anklickbar sind
      customerHint: 'Kattints a gombokra a részletekért.',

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