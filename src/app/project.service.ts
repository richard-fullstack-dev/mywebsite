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
    p.type = "frontend"
    p.technologies = "Angular, TypeScript, Bootstrap, Sass, Firebase"
    p.liveUrl = "https://richard-movies.web.app"
    p.githubUrl = "https://github.com/richard-fullstack-dev/hosting_movie-rating-app"
    // Bilder der Movie Rating App: Dateinamen im Ordner assets
    p.images = ["assets/movie-app.png", "assets/movie-app-2.png", "assets/movie-app-3.png"]
    this.projects.push(p)
  }
}