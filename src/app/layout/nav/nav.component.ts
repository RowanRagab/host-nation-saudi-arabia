import {Component, HostListener} from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import {NgClass} from '@angular/common';
import {MainService} from "../../features/services/main.service";

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [RouterLink, RouterModule, NgClass],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }
  updateYear(newDate: string) {
    console.log(newDate);
  }
}
