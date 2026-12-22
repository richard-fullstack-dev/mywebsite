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
      customerIntro: 'Meine erste fertige Webseite für ein echtes Unternehmen. Kostenlos als Referenzprojekt gemacht. Texte und Fotos: Diana, mit ihrer Zustimmung.',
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

      // Startseite: kurzer Text unter Meine Projekte
      projectsIntro: 'Das sind meine eigenen Projekte aus der Frontend-Ausbildung.',

      // Kontakt: Texte für die Seite Kontakt
      contactTitle: 'Kontakt',
      contactSubtitle: 'Schreib mir gern eine Nachricht',
      contactIntro: 'Ich bin motiviert, fleißig und gewissenhaft. Ich lerne gern Neues und gebe nicht schnell auf. Ich möchte in einem Entwickler-Team arbeiten und gemeinsam mit anderen besser werden. Wenn du eine Stelle für einen Junior Frontend Entwickler hast oder einfach mit mir sprechen möchtest, melde dich gern bei mir.',
      contactAboutTitle: 'Über mich',
      contactLocation: 'Ich lebe seit 2017 in Österreich, aktuell in 8350 Fehring.',
      contactEducation: 'Frontend-Ausbildung abgeschlossen, jetzt Java-Backend-Ausbildung bis 05/2027.',
      contactSkills: 'Angular, TypeScript, Bootstrap, Sass, Firebase, Git und GitHub',
      contactLanguages: 'Deutsch (B2), Englisch (Grundkenntnisse), Ungarisch (Muttersprache)',

      // Making-of: Text für den Menüpunkt
      navMakingOf: 'Entstehung',

      // Making-of: Texte für die Seite Making-of
      makingOfTitle: 'So entstand diese Seite',
      makingOfIntro: 'Bei dieser Seite ist nicht das Design am wichtigsten. Wichtig ist, wie ich arbeite. Hier siehst du, wie ich Schritt für Schritt gearbeitet habe.',
      makingOfLogoTitle: 'Mein Logo',
      makingOfLogo: [
        'Der Baum ersetzt das „i“ in „Richard“. Er steht für Wachstum. Die Äste sind wie Branches in Git: Ich arbeite in Versionen und Schritten.',
        'Die Zeichen an den Ästen ({ }, </>, @) stehen für Code, Web und Kontakt. Ich habe nur zwei Farben benutzt: dunkelblau und weiß.'
      ],
      makingOfLogoIdea: 'Die Idee und die Form kommen von mir. Die KI hat das Bild als Code (SVG) gezeichnet.',
      makingOfWorkTitle: 'Meine Arbeitsweise',
      makingOfWork: [
        'Kleine Schritte: Jede Änderung ist ein eigener Commit mit einer kurzen Nachricht, zum Beispiel "Add navbar".',
        'Eigene Arbeitskopie: Jede neue Funktion hat einen eigenen Branch. Der Branch main bleibt stabil.',
        'Prüfung vor dem Einbau: Neue Teile kommen mit einem Pull Request in main. Vorher teste ich die Seite im Browser und mit ng build.',
        'Nachvollziehbar: In der Git-Historie sieht man, was ich wann geändert habe.',
        'Dokumentiert: Im Code stehen kurze Kommentare. Meine Schritte halte ich schriftlich fest.',
        'Eigener Code: Ich habe den Code selbst geschrieben, hauptsächlich mit Techniken aus meinem Kurs.'
      ],
      makingOfTechTitle: 'Technik',
      makingOfTech: [
        'Angular 17 (NgModule) und TypeScript',
        'Bootstrap und Sass',
        'Firebase Hosting',
        'Drei Sprachen (DE, EN, HU) mit einem eigenen LanguageService'
      ],
      makingOfAiTitle: 'Wo ich KI genutzt habe',
      makingOfAi: [
        'Die KI hat mir das Ziel und Beispiele aus dem Kursmaterial gezeigt und meinen Code geprüft.',
        'Das Logo: Idee, Form und Farben sind von mir. Die KI hat es als SVG-Code gezeichnet.',
        'Die Übersetzungen (EN, HU) hat die KI vorgeschlagen. Ich habe sie geprüft.',
        'Die Flaggen (SVG) hat die KI geschrieben. Ich habe die Dateien angelegt.',
        'Die KI hat meine Screenshots auf die gleiche Größe zugeschnitten.',
        'Die Commits, Branches und Pull Requests mache ich selbst.'
      ],
      makingOfRepo: 'Code auf GitHub ansehen',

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
      customerIntro: 'My first finished website for a real business. Made for free as a reference project. Texts and photos: Diana, with her consent.',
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

      // Startseite: kurzer Text unter Meine Projekte
      projectsIntro: 'These are my own projects from my frontend training.',

      // Kontakt: Texte für die Seite Kontakt
      contactTitle: 'Contact',
      contactSubtitle: 'Feel free to send me a message',
      contactIntro: 'I am motivated, hard-working and conscientious. I enjoy learning new things and I do not give up quickly. I want to work in a developer team and get better together with others. If you have a position for a junior frontend developer, or you just want to talk to me, please get in touch.',
      contactAboutTitle: 'About me',
      contactLocation: 'I have lived in Austria since 2017, currently in 8350 Fehring.',
      contactEducation: 'Frontend training finished, now Java backend training until 05/2027.',
      contactSkills: 'Angular, TypeScript, Bootstrap, Sass, Firebase, Git and GitHub',
      contactLanguages: 'German (B2), English (basic), Hungarian (native)',

      // Making-of: Text für den Menüpunkt
      navMakingOf: 'How it was made',

      // Making-of: Texte für die Seite Making-of
      makingOfTitle: 'How this site was made',
      makingOfIntro: 'The design is not the most important thing on this site. How I work is what matters. Here you can see how I worked step by step.',
      makingOfLogoTitle: 'My logo',
      makingOfLogo: [
        'The tree replaces the "i" in "Richard". It stands for growth. The branches are like branches in Git: I work in versions and steps.',
        'The signs on the branches ({ }, </>, @) stand for code, web and contact. I used only two colors: dark blue and white.'
      ],
      makingOfLogoIdea: 'The idea and the shape are mine. The AI drew the picture as code (SVG).',
      makingOfWorkTitle: 'How I work',
      makingOfWork: [
        'Small steps: Every change is its own commit with a short message, for example "Add navbar".',
        'Own working copy: Every new feature has its own branch. The main branch stays stable.',
        'Check before merging: New parts go into main with a pull request. Before that I test the site in the browser and with ng build.',
        'Easy to follow: The Git history shows what I changed and when.',
        'Documented: There are short comments in the code. I write down my steps.',
        'My own code: I wrote the code myself, mainly with techniques from my course.'
      ],
      makingOfTechTitle: 'Technology',
      makingOfTech: [
        'Angular 17 (NgModule) and TypeScript',
        'Bootstrap and Sass',
        'Firebase Hosting',
        'Three languages (DE, EN, HU) with my own LanguageService'
      ],
      makingOfAiTitle: 'Where I used AI',
      makingOfAi: [
        'The AI showed me the goal and examples from the course material and checked my code.',
        'The logo: the idea, shape and colors are mine. The AI drew it as SVG code.',
        'The AI suggested the translations (EN, HU). I checked them.',
        'The AI wrote the flags (SVG). I created the files.',
        'The AI cropped my screenshots to the same size.',
        'I make the commits, branches and pull requests myself.'
      ],
      makingOfRepo: 'View the code on GitHub',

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
      customerIntro: 'Az első kész weboldalam egy valódi vállalkozásnak. Ingyen, referenciamunkaként készült. A szövegek és a fotók Dianától származnak, a hozzájárulásával.',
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

      // Startseite: kurzer Text unter Meine Projekte
      projectsIntro: 'Ezek a saját projektjeim a frontend képzésemből.',

      // Kontakt: Texte für die Seite Kontakt
      contactTitle: 'Kapcsolat',
      contactSubtitle: 'Nyugodtan írj nekem',
      contactIntro: 'Motivált, szorgalmas és lelkiismeretes vagyok. Szívesen tanulok újat, és nem adom fel könnyen. Fejlesztői csapatban szeretnék dolgozni, és másokkal együtt fejlődni. Ha van egy junior frontend fejlesztői állásod, vagy csak beszélgetnél velem, keress bátran.',
      contactAboutTitle: 'Rólam',
      contactLocation: '2017 óta élek Ausztriában, jelenleg a 8350 Fehringben.',
      contactEducation: 'A frontend képzés kész, most Java backend képzés 2027. májusig.',
      contactSkills: 'Angular, TypeScript, Bootstrap, Sass, Firebase, Git és GitHub',
      contactLanguages: 'Német (B2), angol (alapszint), magyar (anyanyelv)',

      // Making-of: Text für den Menüpunkt
      navMakingOf: 'Így készült',

      // Making-of: Texte für die Seite Making-of
      makingOfTitle: 'Így készült ez az oldal',
      makingOfIntro: 'Ennél az oldalnál nem a dizájn a legfontosabb, hanem az, hogyan dolgozom. Itt látod, hogyan haladtam lépésről lépésre.',
      makingOfLogoTitle: 'A logóm',
      makingOfLogo: [
        'A fa a „Richard” névben az „i” helyén áll. A növekedést jelképezi. Az ágak olyanok, mint a Git ágai: verziókban és lépésekben dolgozom.',
        'Az ágakon lévő jelek ({ }, </>, @) a kódot, a webet és a kapcsolatot jelképezik. Csak két színt használtam: sötétkéket és fehéret.'
      ],
      makingOfLogoIdea: 'Az ötlet és a forma tőlem származik. Az MI SVG-kódként rajzolta meg a képet.',
      makingOfWorkTitle: 'Hogyan dolgozom',
      makingOfWork: [
        'Kis lépések: Minden változtatás külön commit, rövid üzenettel, például "Add navbar".',
        'Saját munkamásolat: Minden új funkciónak saját ága van. A main ág stabil marad.',
        'Ellenőrzés beolvasztás előtt: Az új részek Pull Requesttel kerülnek a main ágba. Előtte kipróbálom az oldalt a böngészőben és az ng build paranccsal.',
        'Követhető: A Git-történetben látszik, mit változtattam és mikor.',
        'Dokumentált: A kódban rövid kommentek vannak. A lépéseimet írásban rögzítem.',
        'Saját kód: A kódot magam írtam, főleg a tanfolyamon tanult technikákkal.'
      ],
      makingOfTechTitle: 'Technika',
      makingOfTech: [
        'Angular 17 (NgModule) és TypeScript',
        'Bootstrap és Sass',
        'Firebase Hosting',
        'Három nyelv (DE, EN, HU) saját LanguageService-szel'
      ],
      makingOfAiTitle: 'Hol használtam MI-t',
      makingOfAi: [
        'Az MI megmutatta a célt és példákat a tananyagból, és átnézte a kódomat.',
        'A logó: az ötlet, a forma és a színek tőlem származnak. Az MI SVG-kódként rajzolta meg.',
        'A fordításokat (EN, HU) az MI javasolta. Én ellenőriztem őket.',
        'A zászlókat (SVG) az MI írta. A fájlokat én hoztam létre.',
        'Az MI egyforma méretűre vágta a képernyőképeimet.',
        'A commitokat, ágakat és Pull Requesteket magam készítem.'
      ],
      makingOfRepo: 'A kód megtekintése a GitHubon',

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