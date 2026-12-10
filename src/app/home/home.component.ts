import { Component } from '@angular/core';
import { ProjectService } from '../project.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.sass'
})
export class HomeComponent {

  // Service: liefert die Liste der Projekte
  constructor(public service: ProjectService) { }
}