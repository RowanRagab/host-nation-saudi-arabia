import {Component, HostListener, OnInit} from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {HttpClient, HttpClientModule} from "@angular/common/http";
import Globe from "globe.gl";
import {FooterComponent} from "../../../layout/footer/footer.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HttpClientModule, FooterComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  countries: any;
  currentLocation = {lat: 23.806908, lng: 44.6996};
  myGlobe: any;
  selectedCountry: any = null;
  previousCountry: any = null;
  globeWidth: number = 491;
  globeHeight: number = 491;

  constructor(private httpClient: HttpClient, private router: Router) {
  }

  ngOnInit() {
    this.onResize();
    window.addEventListener('resize', this.onResize.bind(this));
    const globeElement = document.getElementById('globeViz');

    if (globeElement) {
      this.myGlobe = Globe()
        .globeImageUrl('//unpkg.com/three-globe/example/img/earth-day.jpg')
        .backgroundImageUrl('')
        .backgroundColor('rgba(0, 0, 0, 0)')
        .showGlobe(true)
        .showAtmosphere(false)
        .width(this.globeWidth)
        .height(this.globeHeight)
        .pointOfView({lat: 23.806908, lng: 44.6996, altitude: 1.8}, 1);
      // .onZoom(() => {
      //   this.myGlobe.pointOfView({ lat: 23.806908, lng: 44.6996, altitude: 1.5 }, 0);
      // });

      this.httpClient
        .get('../assets/geo/ne_110m_admin_0_countries.geojson')
        .subscribe((countries: any) => {
          const sortOrder = [
            'South Africa',
            'Brazil',
            'Russia',
            'Qatar',
            'Mexico',
            'United States of America',
            'Canada',
            'Spain',
            'Morocco',
            'Portugal',
            'Saudi Arabia',

          ];
          // this.countries = countries.features.filter((country: any) =>
          //   ['Saudi Arabia', 'Brazil', 'Russia', 'Germany', 'South Africa', 'Qatar','United States of America','Canada','Spain','Morocco','Portugal'].includes(
          //     country.properties.ADMIN
          //   )
          // );
          this.countries = countries.features
          .filter((country: any) =>
            sortOrder.includes(country.properties.ADMIN)
          )
          .sort((a: any, b: any) => {
            return (
              sortOrder.indexOf(a.properties.ADMIN) -
              sortOrder.indexOf(b.properties.ADMIN)
            );
          });
console.log(this.countries);
          this.myGlobe
            .polygonsData(this.countries)
            .polygonSideColor(() => '#A154A1')
            .polygonStrokeColor(() => '#2E3569')
            .polygonLabel(
              (d: any) =>
                `<b>${d.properties.ADMIN}</b><hr/><span class="badge bg-success">${d.properties.ADMIN}}</span>`
            )
            .onPolygonHover(
              (hoverD: any) =>
                (globeElement.style.cursor = hoverD ? 'pointer' : '')
            )
            .onPolygonClick((country: any) => this.onCountryClick(country))
            .polygonsTransitionDuration(4000)

            .polygonCapColor(() => 'rgba(161,84,161,0.4)')
            .polygonSideColor(() => '#A154A1')
            .polygonLabel(
              ({properties: d}: any): any => `
          <b>${d.ADMIN} (${d.ISO_A2})</b>

        `
            );

          this.myGlobe.labelsData(this.countries)
            .labelLat((d: any) => d.properties.LABEL_Y)
            .labelLng((d: any) => d.properties.LABEL_X)
            .labelText((d: any) => d.properties.ADMIN)
            .labelSize(() => 1)
            .labelColor(() => 'white')
            .labelResolution(2);

          this.myGlobe(globeElement);
        });
    } else {
      console.error('Element with id "globeViz" not found.');
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(): void {
    const vw = window.innerWidth;
    this.globeWidth = vw * .35;
    this.globeHeight = vw * .35;

    // Set the dimensions of myGlobe if it exists
    if (this.myGlobe) {
      this.myGlobe.width(this.globeWidth).height(this.globeHeight);
    }
  }

  onCountrySelect(event: any): void {
    const selectedCountry = event.target.value;
    const countryData = this.countries.features.find(
      (country: any) => country.properties.ADMIN === selectedCountry
    );
    console.log();

    if (countryData) {
      this.onCountryClick(countryData);
    }
  }

  onCountryClick(country: any): void {
    if (country.properties.ADMIN === 'Saudi Arabia') {
      this.router.navigate(['/main-map']);
    }
    const countryCoords = {
      lat: country.properties.LABEL_Y,
      lng: country.properties.LABEL_X,
    };

    if (isNaN(countryCoords.lat) || isNaN(countryCoords.lng)) {
      console.error('Invalid country coordinates:', countryCoords);
      return;
    }
    if (this.previousCountry) {
      this.previousCountry = null;
    }

    // Set the clicked country as selected and update color
    this.selectedCountry = country;
    this.previousCountry = country;

    this.myGlobe.pointOfView(
      {lat: countryCoords.lat, lng: countryCoords.lng, altitude: 1.8},
      1700
    );


  }

  // Function to determine the polygon color
  getPolygonColor(country: any): string {
    if (
      this.selectedCountry &&
      this.selectedCountry.properties.ADMIN === country.properties.ADMIN
    ) {
      return 'rgba(104,211,145,0.5)';
    }
    return 'rgba(0,152,161,0.2)';
  }

  isHovered = false; // To track hover state


  getCountryFlag(countryName: string): string {
    switch (countryName) {
      case 'Brazil':
        return 'assets/images/flags/brazil.png';
      case 'Russia':
        return 'assets/images/flags/russia.png';
      case 'Germany':
        return 'assets/images/flags/germany.png';
      case 'South Africa':
        return 'assets/images/flags/South-Africa.png';
      case 'Qatar':
        return 'assets/images/flags/qatar.png';
      case 'United States of America':
          return 'assets/images/flags/USA.png';
      case 'Canada':
          return 'assets/images/flags/Canada.png';
      case 'Spain':
          return 'assets/images/flags/Spain.png';
      case 'Morocco':
            return 'assets/images/flags/02.png';
      case 'Portugal':
         return 'assets/images/flags/01.png';
      case 'Saudi Arabia':
        return 'assets/images/flags/Saudi-Arabia.png';
      case 'Mexico':
        return 'assets/images/flags/Mexico.png';
            default:
        return 'assets/images/flags/default.png'; // A default flag image for other countries
    }
  }
  trackByCountry(index: number, item: any): string {
    return item.properties.ADMIN;
  }

}
