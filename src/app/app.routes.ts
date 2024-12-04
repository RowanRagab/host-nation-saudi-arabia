import { Routes } from '@angular/router';
import { MainMapComponent } from './features/components/main-map/main-map.component';
import { CityDetailsComponent } from './features/components/city-details/city-details.component';
import { HomeComponent } from './features/components/home/home.component';
import {EventDetailsComponent} from "./features/components/event-details/event-details.component";

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'main-map', component: MainMapComponent },
    { path: 'city-details/:id', component: CityDetailsComponent },
    { path: 'event-details/:id', component: EventDetailsComponent },
    { path: '**', redirectTo: '' },
];
