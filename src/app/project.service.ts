import { Injectable } from '@angular/core';
import { Project } from './project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  // Liste aller Projekte für die Projektseite
  projects: Project[] = []

  // Liste der Kundenprojekte für die eigene Seite
  customerProjects: Project[] = []

  constructor() {
    this.seed()
  }

  // Startdaten: die Projekte werden hier angelegt
  private seed(): void {
    let p = new Project()
    p.title = "Movie Rating App"
    p.description = "Mit der App kann man Filme bewerten und verwalten. Alle Filme stehen in einer Tabelle. Man gibt Name, Note von 1 bis 10 und einen Text ab und sieht den Durchschnitt. Neue Filme kann man hinzufügen, als Admin kann man Filme ohne Cover löschen. Die Sprache kann gewechselt werden (DE, EN, HU)."
    // Beschreibung auf Englisch und Ungarisch
    p.descriptionEn = "With the app you can rate and manage movies. All movies are in one table. You enter a name, a score from 1 to 10 and a text, and you see the average. You can add new movies, and as admin you can delete movies without a cover. The language can be changed (DE, EN, HU)."
    p.descriptionHu = "Az alkalmazással filmeket lehet értékelni és kezelni. Minden film egy táblázatban van. Megadod a neved, egy 1 és 10 közötti pontszámot és egy szöveget, és látod az átlagot. Új filmeket lehet hozzáadni, adminként a borító nélküli filmeket törölni lehet. A nyelv váltható (DE, EN, HU)."
    p.type = "frontend"
    p.technologies = "Angular, TypeScript, Bootstrap, Sass, Firebase"
    p.liveUrl = "https://richard-movies.web.app"
    p.githubUrl = "https://github.com/richard-fullstack-dev/hosting_movie-rating-app"
    // Bilder der Movie Rating App: Dateinamen im Ordner assets
    p.images = ["assets/movie-app.png", "assets/movie-app-2.png", "assets/movie-app-3.png"]
    this.projects.push(p)

    // Kundenprojekt: Webseite für das Nagelstudio Lunulanails
    let c = new Project()
    c.title = "Lunulanails Nagelstudio Gleisdorf"
    c.description = "Webseite für das Nagelstudio Lunulanails in Gleisdorf mit Startseite, Leistungen, Preisen, Referenzen, Über mich und Kontakt. Mit Angular, Sass und Bootstrap gebaut und mit Firebase Hosting veröffentlicht."
    c.descriptionEn = "Website for the nail studio Lunulanails in Gleisdorf with home, services, prices, references, about me and contact. Built with Angular, Sass and Bootstrap and published with Firebase Hosting."
    c.descriptionHu = "Weboldal a gleisdorfi Lunulanails körömstúdiónak: főoldal, szolgáltatások, árak, referenciák, rólam és kapcsolat. Angularral, Sass-szal és Bootstrappel készült, Firebase Hostingon van közzétéve."
    c.type = "customer"
    c.technologies = "Angular, TypeScript, Bootstrap, Sass, Firebase Hosting"
    c.liveUrl = "https://lunula-nails.web.app"
    c.githubUrl = "https://github.com/richard-fullstack-dev/lunulanails"
    // Bilder von Lunulanails: Dateinamen im Ordner assets
    c.images = ["assets/lunulanails-1.png", "assets/lunulanails-2.png", "assets/lunulanails-3.png", "assets/lunulanails-4.png"]
    // Ablauf von Lunulanails: Schritte auf Deutsch, Englisch und Ungarisch
    c.steps = [
      "Jedes Thema hatte einen eigenen Branch und jede kleine Änderung einen eigenen Commit.",
      "Alle Änderungen kamen mit einem Pull Request in den Branch main.",
      "Ich habe nur von main veröffentlicht, mit Firebase Hosting.",
      "Ich habe nur Techniken aus meinem Frontend-Kurs benutzt."
    ]
    c.stepsEn = [
      "Every topic had its own branch and every small change its own commit.",
      "All changes went into the main branch with a pull request.",
      "I only published from main, with Firebase Hosting.",
      "I only used techniques from my frontend course."
    ]
    c.stepsHu = [
      "Minden témának saját ága, minden kis változtatásnak saját commitja volt.",
      "Minden változtatás Pull Requesttel került a main ágba.",
      "Csak a main ágból tettem közzé, Firebase Hostinggal.",
      "Csak a frontend tanfolyamon tanult technikákat használtam."
    ]
    // KI-Einsatz bei Lunulanails: Text auf Deutsch, Englisch und Ungarisch
    c.ai = "Die KI hat die Fotos für die Seite zugeschnitten und mit dem Logo versehen und meine Screenshots auf gleiche Größe zugeschnitten. Sie hat außerdem die handgeschriebene Preisnotiz von Diana gelesen und Vorschläge für Code und Texte gemacht. Ich habe alles eingefügt, im Browser geprüft und selbst committet, gepusht und gemergt. Layout, Farben und Reihenfolge kommen von mir."
    c.aiEn = "The AI cropped the photos for the site and added the logo, and cropped my screenshots to the same size. It also read the handwritten price note from Diana and made suggestions for code and texts. I pasted everything in, checked it in the browser and committed, pushed and merged it myself. Layout, colors and order are from me."
    c.aiHu = "Az MI a weboldal fotóit körbevágta és ellátta a logóval, a képernyőképeimet pedig egyforma méretűre vágta. Elolvasta Diana kézzel írt árjegyzékét is, és javaslatokat tett a kódhoz és a szövegekhez. Mindent én illesztettem be, a böngészőben ellenőriztem, és magam commitoltam, pusholtam és mergeltem. Az elrendezés, a színek és a sorrend tőlem származik."
    this.customerProjects.push(c)
  }
}