import { Routes } from '@angular/router';
import { MainMapComponent } from './features/components/main-map/main-map.component';
import { CityDetailsComponent } from './features/components/city-details/city-details.component';

export const routes: Routes = [
    { path: '', component: MainMapComponent },
    { path: 'city-details/:id', component: CityDetailsComponent },
    { path: '**', redirectTo: '' },
];
