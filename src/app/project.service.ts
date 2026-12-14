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
    this.customerProjects.push(c)
  }
}