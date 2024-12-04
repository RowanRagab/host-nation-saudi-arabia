import {GeoJSON} from 'geojson';
import {AfterViewInit, Component, HostListener, Inject, NgZone, OnInit, PLATFORM_ID} from '@angular/core';
import {CommonModule, isPlatformBrowser} from '@angular/common';

// amCharts imports
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_saudiArabia from "@amcharts/amcharts5-geodata/saudiArabiaLow";
import {MapPointData} from '../../../core/interfaces/map-point-data';
import {ActivatedRoute, Router} from '@angular/router';
import {MainService} from '../../services/main.service';
import {HttpClient, HttpClientModule} from '@angular/common/http';

@Component({
  selector: 'app-city-details',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './city-details.component.html',
  styleUrls: ['./city-details.component.scss'],
  providers: [MainService]
})
export class CityDetailsComponent implements OnInit {
  constructor(
    private route: ActivatedRoute,
    private _main: MainService,
    @Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone
  ) {
    this._main.date$.subscribe((date: any) => {
    });
  }

  cityId: string | number | null = null;
  allCities = [
    {
      id: "2",
      name: "Makkah",
      data_lng: "40.2542",
      data_lat: "21.4348",
      camelCaseKey: "mekkah",
      img: [
        '/assets/images/city_details/slider_img/Makkah.svg'
      ]
    },
    {
      id: "7",
      name: "Jizan",
      data_lng: "42.726",
      data_lat: "17.3028",
      camelCaseKey: "jizan",
      img: [
        '/assets/images/city_details/slider_img/Jizan.svg'
      ]
    },
    {
      id: "11",
      name: "Abha",
      data_lng: "42.9503",
      data_lat: "19.3484",
      camelCaseKey: "abha",
      img: [
        '/assets/images/city_details/slider_img/Abha1.svg',
        '/assets/images/city_details/slider_img/Abha2.svg',
        '/assets/images/city_details/slider_img/Abha3.svg',
      ]
    },
    {
      id: "5",
      name: "Al Bahah",
      data_lng: "41.4165",
      data_lat: "20.1605",
      camelCaseKey: "alBaha",
      img: [
        '/assets/images/city_details/slider_img/Al Bahah.svg'
      ]
    },
    {
      id: "4",
      name: "Al Jawf",
      data_lng: "38.3651",
      data_lat: "29.5589",
      camelCaseKey: "jawaf",
      img: [
        '/assets/images/city_details/slider_img/Al Jawf.svg'
      ]
    },
    {
      id: "8",
      name: "Al Hudud ash Shamaliyah",
      data_lng: "43.3124",
      data_lat: "29.227",
      camelCaseKey: "arar",
      img: [
        '/assets/images/city_details/slider_img/Al Hudud ash Shamaliyah.svg'
      ]
    },
    {
      id: "10",
      name: "Tabuk",
      data_lng: "36.8014",
      data_lat: "27.9146",
      camelCaseKey: "tabuk",
      img: [
        '/assets/images/city_details/slider_img/slider_1.svg'
      ]
    },
    {
      id: "9",
      name: "Ha'il",
      data_lng: "41.7076",
      data_lat: "27.2652",
      camelCaseKey: "hail",
      img: [
        '/assets/images/city_details/slider_img/Hail.svg'
      ]
    },
    {
      id: "12",
      name: "Al Quassim",
      data_lng: "43.2716",
      data_lat: "25.9478",
      camelCaseKey: "buraydah",
      img: [
        '/assets/images/city_details/slider_img/Al Quassim.svg'
      ]
    },
    {
      id: "3",
      name: "Al Madinah",
      data_lng: "39.4378",
      data_lat: "24.9279",
      camelCaseKey: "madinah",
      img: [
        '/assets/images/city_details/slider_img/Al Madinah.svg'
      ]
    },
    {
      id: "13",
      name: "Ash Sharqiyah",
      data_lng: "50.1714",
      data_lat: "22.9875",
      camelCaseKey: 'sharawrah',
      img: [
        '/assets/images/city_details/slider_img/Ash Sharqiyah1.svg',
        '/assets/images/city_details/slider_img/Ash Sharqiyah2.svg',
        '/assets/images/city_details/slider_img/Ash Sharqiyah3.svg',
      ]
    },
    {
      id: "1",
      name: "Riyadh",
      camelCaseKey: 'riyadh',
      data_lng: "45.1404",
      data_lat: "23.3432",
      img: [
        '/assets/images/city_details/slider_img/Riyadh1.svg',
        '/assets/images/city_details/slider_img/Riyadh2.svg',
        '/assets/images/city_details/slider_img/Riyadh3.svg',
      ]
    },
    {
      id: "6",
      name: "Najran",
      data_lng: "45.6917",
      data_lat: "18.2931",
      img: [
        '/assets/images/city_details/slider_img/Najran.svg'
      ],
      camelCaseKey: "najran"
    },
    {name: "Rafha", camelCaseKey: "rafha"},
    {name: "Turayf", camelCaseKey: "turayf"},
    {name: "Harad", camelCaseKey: "harad"},
    {name: "Dammam", camelCaseKey: "dammam"},
    {name: "Salwa", camelCaseKey: "salwa"},
    {name: "Hufuf", camelCaseKey: "hufuf"},
    {name: "Dhahran", camelCaseKey: "dhahran"},
    {name: "Jubayl", camelCaseKey: "jubayl"},
    {name: "Ras Tanura", camelCaseKey: "rasTanura"},
    {name: "Ras Al Khafji", camelCaseKey: "rasAlKhafji"},
    {name: "Hafar Al Batin", camelCaseKey: "hafarAlBatin"},
    {name: "King Khalid Military City", camelCaseKey: "kingKhalidMilitaryCity"},
    {name: "Sakaka", camelCaseKey: "sakaka"},
    {name: "Kaf", camelCaseKey: "kaf"},
    {name: "Haql", camelCaseKey: "haql"},
    {name: "Al Bir", camelCaseKey: "alBir"},
    {name: "Jubbah", camelCaseKey: "jubbah"},
    {name: "Khamasin", camelCaseKey: "khamasin"},
    {name: "Sulayyil", camelCaseKey: "sulayyil"},
    {name: "Layla", camelCaseKey: "layla"},
    {name: "Halaban", camelCaseKey: "halaban"},
    {name: "Afif", camelCaseKey: "afif"},
    {name: "Dawadimi", camelCaseKey: "dawadimi"},
    {name: "Sulaymaniyah", camelCaseKey: "sulaymaniyah"},
    {name: "Majmaah", camelCaseKey: "majmaah"},
    {name: "Qalat Bishah", camelCaseKey: "qalatBishah"},
    {name: "Khamis Mushayt", camelCaseKey: "khamisMushayt"},
    {name: "Unayzah", camelCaseKey: "unayzah"},
    {name: "Rabigh", camelCaseKey: "rabigh"},
    {name: "Jeddah", camelCaseKey: "jeddah"},
    {name: "Qunfudhah", camelCaseKey: "qunfudhah"},
    {name: "Taif", camelCaseKey: "taif"},
    {name: "Rawdah", camelCaseKey: "rawdah"},
    {name: "Zalim", camelCaseKey: "zalim"},
    {name: "Ula", camelCaseKey: "ula"},
    {name: "Yanbu Al Bahr", camelCaseKey: "yanbuAlBahr"},
    {name: "Badr Hunayn", camelCaseKey: "badrHunayn"},
    {name: "Tabuk", camelCaseKey: "tabuk"},
    {name: "Tayma", camelCaseKey: "tayma"},
    {name: "Duba", camelCaseKey: "duba"},
    {name: "Wajh", camelCaseKey: "wajh"},
    {name: "Umm Lajj", camelCaseKey: "ummLajj"}
  ];
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  previousDate!: string

  updateYear(newDate: string) {
    // Compare with the previous date
    if (newDate !== this.previousDate) {
      this.previousDate = newDate;
      this.getDetails(this.previousDate);
    }
  }

  getCityImg(selectedCityName: string) {
    const selectedCity = this.allCities.find(city => city.name === selectedCityName);

    if (selectedCity) {
      return selectedCity.img;  // Return the images for the selected city
    } else {
      return ['/assets/images/city_details/slider_img/slider_1.svg'];
    }
  }

  sliderImgs = [
    {img: '/assets/images/city_details/slider_img/slider_1.svg', title: 'slider 1'},
    {img: '/assets/images/city_details/slider_img/slider_2.svg', title: 'slider 2'},
    {img: '/assets/images/city_details/slider_img/slider_3.svg', title: 'slider 3'},
    {img: '/assets/images/city_details/slider_img/slider_4.svg', title: 'slider 4'},
  ];
  Imgs = [
    {img: '/assets/images/city_details/user_sliders/user_1.svg', title: 'slider 1'},
    {img: '/assets/images/city_details/user_sliders/user_2.svg', title: 'slider 2'},
    {img: '/assets/images/city_details/user_sliders/user_3.svg', title: 'slider 3'},
    {img: '/assets/images/city_details/user_sliders/user_4.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_5.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_6.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_7.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_8.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_9.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_10.svg', title: 'slider 4'},
    {img: '/assets/images/city_details/user_sliders/user_11.svg', title: 'slider 4'},
  ];
  selectedTitle: any;
  selectedItem: any;
  selectedItemTo: any
  sourceImage!: string

  GetTitle(item: any) {
    this.selectedTitle = item?.cf_859;
    this.selectedItem = item;
    // Create selectedItemTo with a bigger array
    const maxLength = Math.max(
      item?.description?.length || 0,
      item?.Stakeholder?.length || 0,
      item?.sector?.length || 0,
      item?.time?.length || 0
    );

    this.selectedItemTo = [];

    for (let i = 0; i < maxLength; i++) {
      this.selectedItemTo.push({
        cf_859: item?.cf_859 || '',
        description: item?.description && item.description[i] ? item.description[i] : 'N/A',
        stakeholder: item?.Stakeholder && item.Stakeholder[i] ? item.Stakeholder[i] : 'N/A',
        sector: item?.sector && item.sector[i] ? item.sector[i] : 'N/A',
        name: item?.name && item.name[i] ? item.name[i] : 'N/A',
        time: item?.time && item.time[i] ? item.time[i] : 'N/A',
        locations: item?.locations && item.locations[i] ? item.locations[i] : 'N/A',
      });
    }
    this.sourceImage = ''
    if (this.isTitleInArray(this.selectedTitle, ['Branding', 'City Branding - Flags', 'image3'])) {
      this.sourceImage = '/assets/images/tags/branding.png';
    } else if (this.isTitleInArray(this.selectedTitle, ['Celebrate your shirt', 'image2', 'image3'])) {
      this.sourceImage = '/assets/images/tags/sports.png';
    } else if (this.isTitleInArray(this.selectedTitle, ['Drone Show', 'image2', 'image3'])) {
      this.sourceImage = '/assets/images/tags/drone-show.svg';
    } else if (this.isTitleInArray(this.selectedTitle, ['Collaboration', 'image2', 'image3'])) {
      this.sourceImage = '/assets/images/city_details/user_sliders/user_4.svg';
    } else if (this.isTitleInArray(this.selectedTitle, ['Digital Work', 'image2', 'image3'])) {
      this.sourceImage = '/assets/images/city_details/user_sliders/user_9.svg';
    } else if (this.isTitleInArray(this.selectedTitle, ['Fireworks', 'image2', 'image3'])) {
      this.sourceImage = '/assets/images/city_details/user_sliders/user_5.svg';
    } else if (this.selectedTitle.toLowerCase().includes('physical')) {
      this.sourceImage = '/assets/images/city_details/user_sliders/user_8.svg';
    } else if (this.isTitleInArray(this.selectedTitle, ['Social Media', 'xxx', 'xxx'])) {
      this.sourceImage = '/assets/images/city_details/user_sliders/social.svg';
    } else {
      const defaultImages = this.getCityImg(this.selectedCity.name);
      if (defaultImages) {
        this.sourceImage = defaultImages[0];
      }
    }

    this.setInitialIndex();
  }

  isTitleInArray(title: string, array: string[]): boolean {
    return array.includes(title);
  }


  itemsUsers: any = [
    {
      images: [
        '/assets/images/city_details/user_sliders/user_1.svg',
      ],
      title: 'Drone Shows',
      itemId: 1,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_4.svg',
      ],
      title: 'Social Media',
      itemId: 2,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_5.svg',
        '/assets/images/city_details/user_sliders/user_6.svg'
      ],
      title: 'City Branding - Flags',
      itemId: 3,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_7.svg',
      ],
      title: 'Celebrate your shirt',
      itemId: 4,
      sector: 'Ulta-High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_8.svg',
      ],
      title: 'Physical Activation',
      itemId: 5,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_9.svg',
      ],
      title: 'Digital Activations',
      itemId: 6,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_10.svg',
      ],
      title: 'Promotions and Giveaways',
      itemId: 7,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_11.svg',
      ],
      title: 'Tourism and Hospitality',
      itemId: 8,
      sector: 'High'
    },
    {
      images: [
        '/assets/images/city_details/user_sliders/user_12.svg',
      ],
      title: 'Cultural Activations',
      itemId: 9,
      sector: 'High'
    },
  ];
  userId: number | string | null = null;
  selectedUserData: any = false;
  selectedCity: any;

  getUserData(id: number | string | null) {
    this.userId = id;
    this.selectedUserData = true;
  }

  private root!: am5.Root;
  activity_locations: any;
  activity_typs: any;

  getDetails(date: string = '') {
    this._main
      .getDetails(this.selectedCity?.name, date)
      .subscribe(res => {
        this.activity_locations = res?.data?.activity_locations;
        this.activity_typs = res?.data?.activity_typs;
        if (this.activity_locations) {
          this.replaceCitiesWithActiveLocations();
        }
      });
  }

  replaceCitiesWithActiveLocations() {
    const [selectedLatitude, selectedLongitude] = this.selectedItemToView.locations.split(",").map((coord: any) => parseFloat(coord.trim()));
    const highlightedLocation = {
      title: this.selectedItemToView.name + ' - ' + this.selectedItemToView.stakeholder,
      latitude: selectedLatitude,
      longitude: selectedLongitude,
      color: am5.color(0xff0000),
      isHighlighted: true,
    };

    // Filter out the already displayed location from the list of all locations
    const allLocations = this.selectedItem.locations.map((locationStr: string) => {
      const [latitude, longitude] = locationStr.split(",").map((coord: any) => parseFloat(coord.trim()));
      return { latitude, longitude };
    }).filter((location: any) => location.latitude !== selectedLatitude || location.longitude !== selectedLongitude);

    this.renderMap([...allLocations,highlightedLocation], highlightedLocation);
    console.log([...allLocations,highlightedLocation]);
  }


  renderMap(cities: Array<{ title: string; latitude: number; longitude: number }>, highlightedLocation: any) {
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
      this.root = am5.Root.new("mapDiv");
      const chart = this.root.container.children.push(
        am5map.MapChart.new(this.root, {
          panX: "translateX",
          panY: "translateY",
          projection: am5map.geoMercator(),
        })
      );

      const backgroundSeries = chart.series.push(am5map.MapPolygonSeries.new(this.root, {}));
      backgroundSeries.mapPolygons.template.setAll({
        fill: am5.color(0xeeeeee),
        fillOpacity: 0,
        strokeOpacity: 0,
      });

      const polygonSeries = chart.series.push(
        am5map.MapPolygonSeries.new(this.root, { geoJSON: am5geodata_saudiArabia })
      );
      polygonSeries.mapPolygons.template.setAll({
        tooltipText: "{name}",
        fill: am5.color(0xA154A1),
        fillOpacity: 0.3,
        stroke: am5.color(0x30132d),
        strokeWidth: 0,
      });

      const pointSeries = chart.series.push(am5map.MapPointSeries.new(this.root, {}));

      pointSeries.bullets.push(() => {
        const container = am5.Container.new(this.root, {
          tooltipText: "{title}",
          cursorOverStyle: "pointer",
        });

        container.events.on("click", e => {
          const dataContext = e.target.dataItem?.dataContext as { url?: string };
          if (dataContext?.url) {
            window.location.href = dataContext.url;
          }
        });

        const square = container.children.push(
          am5.Rectangle.new(this.root, {
            width: 3,
            height: 3,
            fill: am5.color(0x00ff00),
            strokeOpacity: 0,
            strokeWidth: 0,
            centerX: am5.p50,
            centerY: am5.p50,
          })
        );

        square.animate({
          key: "scale",
          from: 1,
          to: 7,
          duration: 1000,
          easing: am5.ease.out(am5.ease.cubic),
          loops: Infinity,
        });

        square.animate({
          key: "opacity",
          from: 1,
          to: 0.1,
          duration: 1000,
          easing: am5.ease.out(am5.ease.cubic),
          loops: Infinity,
        });

        return am5.Bullet.new(this.root, { sprite: container });
      });

      // Add city markers and highlight the selected location
      cities.forEach(city => {
        const isHighlighted = highlightedLocation && highlightedLocation.title === city.title;

        pointSeries.data.push({
          geometry: { type: "Point", coordinates: [city.longitude, city.latitude] },
          title: city.title,
          fill: isHighlighted ? am5.color(0xFF0000) : am5.color(0x00ff00),
        });
      });

      // Add zoom control
      let zoomControl = chart.set("zoomControl", am5map.ZoomControl.new(this.root, {}));
      zoomControl.homeButton.set("visible", false);
      chart.set("zoomLevel", 1);
      zoomControl.setAll({
        layout: this.root.horizontalLayout,
        x: am5.p50,
        y: am5.percent(95),
        centerX: am5.p50,
        centerY: am5.p50,
      });
      zoomControl.children.each((button) => {
        button.setAll({
          marginLeft: 4, // Add margin for spacing between buttons
          marginRight: 4,
        });
      });
      zoomControl.homeButton.setAll({
        background: am5.Rectangle.new(this.root, {
          fill: am5.color(0x28a745), // Positive green
          fillOpacity: 0,
        }),
      });
      zoomControl.homeButton.events.on("click", function () {
        chart.goHome();
      });
    });
  }





  // Run code only in the browser
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => f());
    }
  }

  ngOnInit(): void {

    this.route.paramMap.subscribe(params => {
      this.cityId = params.get('id');
    });
    if (this.cityId) {
      this.selectedCity = this.allCities.find(city => city.camelCaseKey === this.cityId);
    }
    this.getDetails()

  }

  ngOnDestroy() {
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }

  selectedIndex: any;
  selectedItemToView: any;
  isCarouselDisabled: boolean = false

  navigateCarousel(direction: string) {
    const totalItems = this.selectedItemTo.length;

    // Disable buttons
    this.isCarouselDisabled = true;

    if (direction === 'next') {
      this.selectedIndex = (this.selectedIndex + 1) % totalItems;
    } else if (direction === 'prev') {
      this.selectedIndex = (this.selectedIndex - 1 + totalItems) % totalItems;
    }

    this.selectedItemToView = this.selectedItemTo[this.selectedIndex];
    this.replaceCitiesWithActiveLocations();

    // Re-enable buttons after 0.5 seconds
    setTimeout(() => {
      this.isCarouselDisabled = false;
    }, 500);
  }


  setInitialIndex() {
    this.selectedIndex = 0;
    this.selectedItemToView = this.selectedItemTo[this.selectedIndex];
    this.replaceCitiesWithActiveLocations()
  }
}
