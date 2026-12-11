import { Injectable } from '@angular/core';
import { Project } from './project';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  // Liste aller Projekte für die Projektseite
  projects: Project[] = []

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
  }
}