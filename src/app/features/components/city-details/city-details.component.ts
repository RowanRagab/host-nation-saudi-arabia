import { GeoJSON } from 'geojson';
import { AfterViewInit, Component, Inject, NgZone, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

// amCharts imports
import * as am5 from "@amcharts/amcharts5";
import * as am5map from "@amcharts/amcharts5/map";
import am5geodata_saudiArabia from "@amcharts/amcharts5-geodata/saudiArabiaLow";
import { MapPointData } from '../../../core/interfaces/map-point-data';
import { ActivatedRoute, Router } from '@angular/router';
import { MainService } from '../../services/main.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-city-details',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './city-details.component.html',
  styleUrls: ['./city-details.component.scss'],
  providers:[MainService]
})
export class CityDetailsComponent implements  OnInit{
  constructor(
    private route: ActivatedRoute,
    private _main:MainService,
    @Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone
  ) { }
  cityId:string | number | null = null;
  saudiArabiaCitiesName = [
    { id: "2", name: "Makkah", data_lng: "40.2542", data_lat: "21.4348" , img:[
      '/assets/images/city_details/slider_img/Makkah.svg'
    ]},
    { id: "7", name: "Jizan", data_lng: "42.726", data_lat: "17.3028",img:[
      '/assets/images/city_details/slider_img/Jizan.svg'
    ] },
    { id: "11", name: "Abha", data_lng: "42.9503", data_lat: "19.3484",
      img:[
        '/assets/images/city_details/slider_img/Abha1.svg',
        '/assets/images/city_details/slider_img/Abha2.svg',
        '/assets/images/city_details/slider_img/Abha3.svg',
      ]
     },
    { id: "5", name: "Al Bahah", data_lng: "41.4165", data_lat: "20.1605"
      ,img:[
        '/assets/images/city_details/slider_img/Al Bahah.svg'
      ]
     },
    { id: "4", name: "Al Jawf", data_lng: "38.3651", data_lat: "29.5589",
      img:[
        '/assets/images/city_details/slider_img/Al Jawf.svg'
      ]
     },
    { id: "8", name: "Al Hudud ash Shamaliyah", data_lng: "43.3124", data_lat: "29.227",
      img:[
        '/assets/images/city_details/slider_img/Al Hudud ash Shamaliyah.svg'
      ]
     },
    { id: "10", name: "Tabuk", data_lng: "36.8014", data_lat: "27.9146",
      img:[
        '/assets/images/city_details/slider_img/slider_1.svg'
      ]
     },
    { id: "9", name: "Ha'il", data_lng: "41.7076", data_lat: "27.2652" ,
      img:[
        '/assets/images/city_details/slider_img/Hail.svg'
      ]
    },
    { id: "12", name: "Al Quassim", data_lng: "43.2716", data_lat: "25.9478" ,
      img:[
        '/assets/images/city_details/slider_img/Al Quassim.svg'
      ]
    },
    { id: "3", name: "Al Madinah", data_lng: "39.4378", data_lat: "24.9279",
      img:[
        '/assets/images/city_details/slider_img/Al Madinah.svg'
      ]
     },
    { id: "13", name: "Ash Sharqiyah", data_lng: "50.1714", data_lat: "22.9875",
      img:[
        '/assets/images/city_details/slider_img/Ash Sharqiyah1.svg',
        '/assets/images/city_details/slider_img/Ash Sharqiyah2.svg',
        '/assets/images/city_details/slider_img/Ash Sharqiyah3.svg',
      ]
     },
    { id: "1", name: "Riyadh", data_lng: "45.1404", data_lat: "23.3432",
      img:[
        '/assets/images/city_details/slider_img/Riyadh1.svg',
        '/assets/images/city_details/slider_img/Riyadh2.svg',
        '/assets/images/city_details/slider_img/Riyadh3.svg',
      ]
     },
    { id: "6", name: "Najran", data_lng: "45.6917", data_lat: "18.2931" ,
      img:[
        '/assets/images/city_details/slider_img/Najran.svg'
      ]
    }
];
getCityImg(selectedCityName: string) {
  const selectedCity = this.saudiArabiaCitiesName.find(city => city.name === selectedCityName);
  
  if (selectedCity) {
    return selectedCity.img;  // Return the images for the selected city
  } else {
    return ['/assets/images/city_details/slider_img/slider_1.svg']; // Default image if no city matches
  }
}
  sliderImgs = [
    { img: '/assets/images/city_details/slider_img/slider_1.svg', title: 'slider 1' },
    { img: '/assets/images/city_details/slider_img/slider_2.svg', title: 'slider 2' },
    { img: '/assets/images/city_details/slider_img/slider_3.svg', title: 'slider 3' },
    { img: '/assets/images/city_details/slider_img/slider_4.svg', title: 'slider 4' },
  ];
  Imgs = [
    { img: '/assets/images/city_details/user_sliders/user_1.svg', title: 'slider 1' },
    { img: '/assets/images/city_details/user_sliders/user_2.svg', title: 'slider 2' },
    { img: '/assets/images/city_details/user_sliders/user_3.svg', title: 'slider 3' },
    { img: '/assets/images/city_details/user_sliders/user_4.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_5.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_6.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_7.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_8.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_9.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_10.svg', title: 'slider 4' },
    { img: '/assets/images/city_details/user_sliders/user_11.svg', title: 'slider 4' },
  ];
  selectedTitle:any;
GetTitle(title:any){
  this.selectedTitle = title
}
  items = [
    { title: 'Drone Shows', count: '01' , id:1 },
    { title: 'Social Media', count: '02',id:2 },
    { title: 'City Branding - Flags', count: '02',id:3 },
    { title: 'Celebrate your shirt', count: '01',id:4 },
    { title: 'Physical Activation', count: '01',id:5 },
    { title: 'Digital Activations', count: '01',id:6 },
    { title: 'Promotions and Giveaways', count: '01',id:7 },
    { title: 'Tourism and Hospitality', count: '01',id:8 },
    { title: 'Cultural Activations', count: '01',id:9 },
  ];
  itemsUsers: any = [
    { 
      images: [
        '/assets/images/city_details/user_sliders/user_1.svg',
      ], 
      title: 'Drone Shows', 
      itemId: 1 ,
      sector: 'High'
    },
    { 
      images: [
        '/assets/images/city_details/user_sliders/user_4.svg',
      ], 
      title: 'Social Media', 
      itemId: 2 ,
      sector: 'High'
    },
    { 
      images: [
        '/assets/images/city_details/user_sliders/user_5.svg',
        '/assets/images/city_details/user_sliders/user_6.svg'
      ], 
      title: 'City Branding - Flags' ,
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
  selectedCity:any;
  getUserData(id: number | string | null) {
    this.userId = id;
    this.selectedUserData =true;
  }
  private root!: am5.Root;
  activity_locations:any;
  activity_typs:any;
  getDetails() {
    this._main
      .getDetails(this.saudiArabiaCitiesName.find(city => city.id === this.cityId)?.name)
      .subscribe(res => {
        console.log(this.saudiArabiaCitiesName.find(city => city.id === this.cityId));
        this.activity_locations = res?.data?.activity_locations;
        this.activity_typs = res?.data?.activity_typs;
          if (this.activity_locations) {
          this.replaceCitiesWithActiveLocations();
        }
      });
  }

  selectedActivityType: any;  // Property to hold the selected activity type

selectActivityType(activityType: any) {
  this.selectedActivityType = activityType;
}
  replaceCitiesWithActiveLocations() {
    // Convert active_locations to a usable array
    const locationsArray = this.activity_locations.map((location: string) => {
      const [latitude, longitude] = location.split(",").map(coord => parseFloat(coord.trim()));
      return { title: `Location (${latitude}, ${longitude})`, latitude, longitude };
    });
  
    // Call the map rendering function with the updated locations
    this.renderMap(locationsArray);
  }
  
  renderMap(cities: Array<{ title: string; latitude: number; longitude: number }>) {
    this.browserOnly(() => {
      this.root = am5.Root.new("mapDiv");
  
      // Create the map chart
      const chart = this.root.container.children.push(
        am5map.MapChart.new(this.root, {
          panX: "none",
          panY: "none",
          projection: am5map.geoMercator(),
        })
      );
  
      // Make the map background transparent
      const backgroundSeries = chart.series.push(am5map.MapPolygonSeries.new(this.root, {}));
      backgroundSeries.mapPolygons.template.setAll({
        fill: am5.color(0x0000),
        fillOpacity: 0,
        strokeOpacity: 0,
      });
  
      // Add main polygon series for Saudi Arabia
      const polygonSeries = chart.series.push(
        am5map.MapPolygonSeries.new(this.root, { geoJSON: am5geodata_saudiArabia })
      );
      polygonSeries.mapPolygons.template.setAll({
        tooltipText: "{name}",
        fill: am5.color(0x000000),
        fillOpacity: 0,
        stroke: am5.color(0x30132d),
        strokeWidth: 0,
      });
  
      // Add point series for cities
      const pointSeries = chart.series.push(am5map.MapPointSeries.new(this.root, {}));
      const colorSet = am5.ColorSet.new(this.root, {});
  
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
          to: 0.2,
          duration: 1000,
          easing: am5.ease.out(am5.ease.cubic),
          loops: Infinity,
        });
  
        return am5.Bullet.new(this.root, { sprite: container });
      });
  
      // Add city markers
      cities.forEach(city => {
        pointSeries.data.push({
          geometry: { type: "Point", coordinates: [city.longitude, city.latitude] },
          title: city.title,
        });
      });
      let zoomControl = chart.set("zoomControl", am5map.ZoomControl.new(this.root, {}));
      zoomControl.homeButton.set("visible", false);
      chart.set("zoomLevel", 1);
      zoomControl.setAll({
        layout: this.root.horizontalLayout, // Align the icons in a row
        x: am5.p50, // Center horizontally
        y: am5.percent(95), // Position near the bottom
        centerX: am5.p50, // Adjust centering horizontally
        centerY: am5.p50, // Adjust centering vertically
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
        })})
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
    if(this.cityId){
      this.selectedCity = this.saudiArabiaCitiesName.find(city => city.id === this.cityId);
    }
    this.getDetails()
  }
  // ngAfterViewInit() {
  //   this.browserOnly(() => {
  //     this.root = am5.Root.new("mapDiv");
  
  //     // Create the map chart
  //     const chart = this.root.container.children.push(
  //       am5map.MapChart.new(this.root, {
  //         panX: "none",
  //         panY: "none",
  //         projection: am5map.geoMercator(),
  //       })
  //     );
  
  //     // Make the map background transparent
  //     const backgroundSeries = chart.series.push(am5map.MapPolygonSeries.new(this.root, {}));
  //     backgroundSeries.mapPolygons.template.setAll({
  //       fill: am5.color(0x0000), // Set the map background to white (or transparent)
  //       fillOpacity: 0, // Make the background transparent
  //       strokeOpacity: 0,
  //     });
  
  //     // Add main polygon series for Saudi Arabia
  //     const polygonSeries = chart.series.push(
  //       am5map.MapPolygonSeries.new(this.root, { geoJSON: am5geodata_saudiArabia })
  //     );
  //     polygonSeries.mapPolygons.template.setAll({
  //       tooltipText: "{name}",
  //       fill: am5.color(0x000000), // Set the fill color (can be any color, it will be transparent due to fillOpacity)
  //       fillOpacity: 0, // Set the fill opacity to 0 for transparency
  //       stroke: am5.color(0x30132d), // Set the stroke to transparent (optional, just in case)
  //       strokeWidth: 0, // Remove the border by setting stroke width to 0
  //     });
  //     // Add point series for cities
  //     const pointSeries = chart.series.push(am5map.MapPointSeries.new(this.root, {}));
  //     const colorSet = am5.ColorSet.new(this.root, {});
  
  //     pointSeries.bullets.push(() => {
  //       const container = am5.Container.new(this.root, {
  //         tooltipText: "{title}",
  //         cursorOverStyle: "pointer",
  //       });
      
  //       container.events.on("click", (e) => {
  //         const dataContext = e.target.dataItem?.dataContext as MapPointData;
  //         if (dataContext?.url) {
  //           window.location.href = dataContext.url;
  //         }
  //       });
      
  //       // Create an animated square instead of a circle
  //       const square = container.children.push(
  //         am5.Rectangle.new(this.root, {
  //           width: 3, // Set the width of the square
  //           height: 3, // Set the height of the square
  //           fill: am5.color(0x00ff00), // Set the square color to green
  //           strokeOpacity: 0, // Make the stroke (border) transparent
  //           strokeWidth: 0, // Ensure there's no border by setting stroke width to 0
  //           centerX: am5.p50, // Center the square horizontally
  //           centerY: am5.p50, // Center the square vertically
  //         })
  //       );
      
  //       // Add animations to the square
  //       square.animate({
  //         key: "scale",
  //         from: 1,
  //         to: 7, // Increased scaling for visibility
  //         duration: 1000,
  //         easing: am5.ease.out(am5.ease.cubic),
  //         loops: Infinity,
  //       });
      
  //       square.animate({
  //         key: "opacity",
  //         from: 1,
  //         to: 0.2, // Adjust opacity to create a fading effect
  //         duration:1000,
  //         easing: am5.ease.out(am5.ease.cubic),
  //         loops: Infinity,
  //       });
      
  //       return am5.Bullet.new(this.root, { sprite: container });
  //     });
  
  //     // Add city markers for Saudi Arabia
  //     const cities = [
  //       { title: "Riyadh", latitude: 24.7136, longitude: 46.6753 },
  //       { title: "Jeddah", latitude: 21.4858, longitude: 39.1925 },
  //       { title: "Mecca", latitude: 21.3891, longitude: 39.8579 },
  //       { title: "Dammam", latitude: 26.4207, longitude: 50.0888 },
  //       { title: "Medina", latitude: 24.5247, longitude: 39.5692 },
  //       { title: "Tabuk", latitude: 28.3830, longitude: 36.5662 },
  //       { title: "Taif", latitude: 21.2854, longitude: 40.4267 },
  //       { title: "Khobar", latitude: 26.2172, longitude: 50.1971 },
  //       { title: "Abha", latitude: 18.2164, longitude: 42.5053 },
  //       { title: "Najran", latitude: 17.5661, longitude: 44.2236 },
  //       { title: "Hail", latitude: 27.5114, longitude: 41.7208 },
  //       { title: "Al Baha", latitude: 20.0129, longitude: 41.4677 },
  //       { title: "Jazan", latitude: 16.8892, longitude: 42.5511 },
  //       { title: "Arar", latitude: 30.9753, longitude: 41.0381 },
  //       { title: "Al Qassim", latitude: 26.3367, longitude: 43.9735 },
  //       { title: "Al Khobar", latitude: 26.2187, longitude: 50.2000 },
  //       { title: "Buraidah", latitude: 26.3595, longitude: 43.9745 },
  //       { title: "Sakaka", latitude: 29.9747, longitude: 40.2082 },
  //       { title: "Al Majma'ah", latitude: 25.8872, longitude: 46.6824 },
  //       { title: "Al-Mubarraz", latitude: 25.4304, longitude: 49.5811 },
  //       { title: "Al-Dawadmi", latitude: 23.4644, longitude: 44.4133 },
  //       { title: "Jouf", latitude: 29.8241, longitude: 40.1282 },
  //       { title: "Shahba", latitude: 25.5566, longitude: 41.2644 },
  //       { title: "Dhuhrat Laban", latitude: 24.7550, longitude: 46.6065 },
  //       { title: "Al Faysaliyah", latitude: 26.1996, longitude: 50.0149 },
  //       { title: "Sidhom", latitude: 26.4363, longitude: 49.7221 },
  //       { title: "Haradh", latitude: 22.3071, longitude: 48.4125 },
  //       { title: "Al Mikhwah", latitude: 19.5587, longitude: 42.0469 },
  //       { title: "Al Khobar", latitude: 26.2187, longitude: 50.2000 },
  //       { title: "Abu Hadriah", latitude: 27.0856, longitude: 49.4419 },
  //       { title: "Al Qatif", latitude: 26.7249, longitude: 50.0044 },
  //       { title: "Khamis Mushait", latitude: 18.3106, longitude: 42.7197 },
  //       { title: "Al-Rass", latitude: 25.7302, longitude: 43.5107 },
  //       { title: "Al Aflaj", latitude: 24.2845, longitude: 47.1672 },
  //       { title: "Al Wajh", latitude: 25.0222, longitude: 37.2200 },
  //       { title: "Yanbu", latitude: 24.0897, longitude: 38.0685 },
  //       { title: "Al-Majma'a", latitude: 25.9200, longitude: 46.7254 },
  //       { title: "Qurayyat", latitude: 30.0060, longitude: 40.5717 },
  //       { title: "Rafha", latitude: 29.4202, longitude: 43.5075 },
  //       { title: "Al Baha", latitude: 20.0157, longitude: 41.4678 },
  //       { title: "Al Ahsa", latitude: 25.2470, longitude: 49.5841 },
  //       { title: "Al Qunfudhah", latitude: 19.2001, longitude: 41.6715 },
  //       { title: "Hofuf", latitude: 25.3525, longitude: 49.5764 },
  //       { title: "Al Kharj", latitude: 24.1528, longitude: 47.3319 },
  //       { title: "Al Lith", latitude: 19.6175, longitude: 40.5825 },
  //       { title: "Al Samhan", latitude: 18.3619, longitude: 44.1636 },
  //       { title: "Al Zulfi", latitude: 26.0971, longitude: 45.3754 },
  //       { title: "Hafar Al-Batin", latitude: 27.3779, longitude: 46.0717 },
  //       { title: "Abu Arish", latitude: 17.0569, longitude: 42.5247 },
  //       { title: "Al Ula", latitude: 26.6561, longitude: 37.9394 },
  //       { title: "Duba", latitude: 25.0110, longitude: 35.7104 }
  //     ];
  
  //     pointSeries.data.setAll(
  //       cities.map((city) => ({
  //         geometry: { type: "Point", coordinates: [city.longitude, city.latitude] },
  //         title: city.title,
  //       }))
  //     );
  
  //     chart.chartContainer.get("background")?.events.on("click", function () {
  //       chart.goHome();
  //     });
  //     let zoomControl = chart.set("zoomControl", am5map.ZoomControl.new(this.root, {}));
  //     zoomControl.homeButton.set("visible", false);
  //     chart.set("zoomLevel", 1);
  //     zoomControl.setAll({
  //       layout: this.root.horizontalLayout, // Align the icons in a row
  //       x: am5.p50, // Center horizontally
  //       y: am5.percent(95), // Position near the bottom
  //       centerX: am5.p50, // Adjust centering horizontally
  //       centerY: am5.p50, // Adjust centering vertically
  //     });
  //     zoomControl.children.each((button) => {
  //       button.setAll({
  //         marginLeft: 4, // Add margin for spacing between buttons
  //         marginRight: 4,
  //       });
  //     });
  //     zoomControl.homeButton.setAll({
  //       background: am5.Rectangle.new(this.root, {
  //         fill: am5.color(0x28a745), // Positive green
  //         fillOpacity: 0,
  //       })})
  //     zoomControl.homeButton.events.on("click", function () {
  //       chart.goHome();
  //     });
  
  //     // Center the map on Saudi Arabia
  //     //chart.set("zoomLevel", 3);
  
  //     // Animate chart appearance
  //     chart.appear(1000, 100);
  //   });
  // }

  ngOnDestroy() {
    // Clean up the chart when the component is destroyed
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }
}