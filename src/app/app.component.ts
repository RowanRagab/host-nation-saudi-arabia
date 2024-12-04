import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainMapComponent } from './features/components/main-map/main-map.component';
import { FooterComponent } from './layout/footer/footer.component';
import {NavComponent} from "./layout/nav/nav.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FooterComponent, NavComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'app';
}
