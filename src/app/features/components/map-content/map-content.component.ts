import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, EventEmitter, Inject, Input, NgZone, Output, PLATFORM_ID, ViewChild } from '@angular/core';
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_worldLow from "@amcharts/amcharts5-geodata/worldLow";
import { MapPointData } from '../../../core/interfaces/map-point-data';
import am5geodata_saudiArabia from "@amcharts/amcharts5-geodata/saudiArabiaLow"; // Import Saudi Arabia GeoJSON
import { Router } from '@angular/router';
import { MainService } from '../../services/main.service';

@Component({
  selector: 'app-map-content',
  standalone: true,
  imports: [],
  templateUrl: './map-content.component.html',
  styleUrl: './map-content.component.scss',
  providers:[MainService]
})
export class MapContentComponent implements AfterViewInit{
  currentLanguage: any;

  @Input() defaultCityColor: any;
  @Input() selectedCityColor: any;
  @Input() selectedCityId: string | null = null
  @Input() selectedCityId2: string | null = null
  @Output() emitCityAreaData = new EventEmitter();

  @ViewChild('mapSvg', { static: false }) mapSvg!: ElementRef<SVGElement>;
  selectedCity: string | null = null;
  selectedCityLat: string | null = null
  selectedCityLong: string | null = null
  constructor(
    private router:Router,
    @Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.currentLanguage = 'en';
    }
  }
  onRegionClick(event: any): void {
    if (event.target.id) {
      this.selectedCity = event?.target;
      this.selectedCityId = event?.target?.id;
      this.selectedCityLat = event?.target?.getAttribute('data-lat');
      this.selectedCityLong = event?.target?.getAttribute('data-lng');
    } else {
      this.selectedCity = null;
      this.selectedCityId = null;
    }
    let data: any = {
      id: this.selectedCityId,
      lat: this.selectedCityLat,
      long: this.selectedCityLong,
      name:event?.target?.getAttribute('name')
    }
    this.emitCityAreaData.next({
      selectedRegionInfo: data
    });
    if (this.selectedCityId) {
      this.router.navigate([`/city-details/${this.selectedCityId}`]);
    }
    
  }









  private root!: am5.Root;


  // Run code only in the browser
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => f());
    }
  }

  ngAfterViewInit() {
    
  }

  ngOnDestroy() {
    // Clean up the chart when the component is destroyed
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }
}
