// Projekt: Daten eines Projekts für die Projektseite
export class Project {
    title: string = ""
    description: string = ""
    type: string = ""
    technologies: string = ""
    liveUrl: string = ""
    githubUrl: string = ""
    // Bilder: Liste mit Pfaden zu den Bildern, zB "assets/movie-app.png"
    images: string[] = []
    // Beschreibung auf Englisch und Ungarisch (die deutsche steht in description)
    descriptionEn: string = ""
    descriptionHu: string = ""
    // Ablauf: Schritte, wie das Projekt entstanden ist (Deutsch, Englisch, Ungarisch)
    steps: string[] = []
    stepsEn: string[] = []
    stepsHu: string[] = []
    // KI-Einsatz: wo die KI geholfen hat (Deutsch, Englisch, Ungarisch)
    ai: string = ""
    aiEn: string = ""
    aiHu: string = ""
}