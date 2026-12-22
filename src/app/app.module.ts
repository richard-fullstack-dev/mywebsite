import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { ProjectsComponent } from './projects/projects.component';
import { ContactComponent } from './contact/contact.component';
import { FooterComponent } from './footer/footer.component';
import { LanguagesComponent } from './languages/languages.component';
import { ImpressumComponent } from './impressum/impressum.component';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getDatabase, provideDatabase } from '@angular/fire/database';
import { CustomerComponent } from './customer/customer.component';
import { MakingOfComponent } from './making-of/making-of.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    ProjectsComponent,
    ContactComponent,
    FooterComponent,
    LanguagesComponent,
    ImpressumComponent,
    CustomerComponent,
    MakingOfComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    // Firebase: Verbindung zum Projekt, Anmeldung und Datenbank
    provideFirebaseApp(() => initializeApp({"projectId":"richard-fullstack","appId":"1:197189042397:web:114cc7faa51bae0ff59b34","storageBucket":"richard-fullstack.firebasestorage.app","apiKey":"AIzaSyDJ9s-ZhfUMVjpzG2x_GVbR57DysLfDjiw","authDomain":"richard-fullstack.firebaseapp.com","messagingSenderId":"197189042397","measurementId":"G-791TN5M7PP"})),
    provideAuth(() => getAuth()),
    provideDatabase(() => getDatabase())
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }