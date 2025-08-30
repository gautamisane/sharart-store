import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { ContactComponent } from './contact/contact.component';
import { CollectionComponent } from './collection/collection.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: '', component: HomeComponent },
    { path: 'collection', component: CollectionComponent },
    { path: 'about-us', component: AboutComponent },
    { path: 'contact-us', component: ContactComponent },
];
