import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';
import { ImpressumComponent } from './impressum/impressum.component';
import { CustomerComponent } from './customer/customer.component';
import { MakingOfComponent } from './making-of/making-of.component';

const routes: Routes = [
  {path: "", redirectTo: "home", pathMatch: "full"},
  {path: "home", component: HomeComponent},
  {path: "projects", component: ProjectsComponent},
  {path: "customer", component: CustomerComponent},
  {path: "contact", component: ContactComponent},
  // Impressum: eigene Seite, Link im Footer
  {path: "impressum", component: ImpressumComponent},
    // Making-of: Seite über meine Arbeitsweise
  {path: "making-of", component: MakingOfComponent},
  {path: "**", redirectTo: "home", pathMatch: "full"}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }