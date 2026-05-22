import {Component, HostListener, NgZone, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {GoogleMap, GoogleMapsModule} from "@angular/google-maps";
import {ActivatedRoute, RouterLink} from "@angular/router";
import {MainService} from "../../services/main.service";
import {NgClass, NgForOf, SlicePipe} from "@angular/common";


// ── Dummy activity types per city ─────────────────────────────────────────────
const DUMMY_ACTIVITY_TYPES: Record<string, any[]> = {
    // Shared fallback used when a city key isn't explicitly listed
    _default: [
        {
            cf_859: 'Drone Show',
            count: 12,
            Stakeholder: ['Ministry of Culture', 'Vision 2030', 'Saudi Aramco'],
            description: [
                'A spectacular drone light show illuminating the night sky.',
                'Coordinated drone formation spelling national symbols.',
                'AI-guided drone swarm creating dynamic aerial art.',
            ],
            name: ['Night Drones Vol.1', 'Formation Flight', 'Swarm Art'],
            sector: ['Entertainment', 'Technology', 'Arts'],
            time: ['20:00', '21:30', '22:00'],
            locations: ['24.7136, 46.6753', '24.7200, 46.6800', '24.7050, 46.6700'],
        },
        {
            cf_859: 'Fireworks',
            count: 8,
            Stakeholder: ['Saudi Tourism', 'Event Co.', 'City Council'],
            description: [
                'Grand fireworks display over the city skyline.',
                'Synchronized fireworks with live music.',
                'Family fireworks festival at the waterfront.',
            ],
            name: ['Grand Finale', 'Music & Fire', 'Family Fest'],
            sector: ['Entertainment', 'Tourism', 'Community'],
            time: ['21:00', '22:00', '20:30'],
            locations: ['24.7150, 46.6780', '24.7100, 46.6750', '24.7200, 46.6820'],
        },
        {
            cf_859: 'Sports Activities - Football',
            count: 20,
            Stakeholder: ['Saudi Football Federation', 'Local Club', 'Youth Ministry'],
            description: [
                'Community football tournament for local teams.',
                'Youth football training with professional coaches.',
                'Exhibition match between city teams.',
            ],
            name: ['City Cup', 'Youth League', 'Exhibition Match'],
            sector: ['Sports', 'Youth', 'Community'],
            time: ['16:00', '17:00', '19:00'],
            locations: ['24.7180, 46.6760', '24.7120, 46.6740', '24.7090, 46.6810'],
        },
        {
            cf_859: 'Installations & Art',
            count: 5,
            Stakeholder: ['Ministry of Culture', 'Art Collective', 'University'],
            description: [
                'Interactive light installation exploring national identity.',
                'Sculptural art pieces by local artists.',
                'Digital art projection on heritage buildings.',
            ],
            name: ['Light & Identity', 'Sculpture Walk', 'Heritage Projection'],
            sector: ['Arts', 'Culture', 'Heritage'],
            time: ['18:00', '19:00', '20:00'],
            locations: ['24.7160, 46.6770', '24.7130, 46.6800', '24.7080, 46.6750'],
        },
        {
            cf_859: 'Public Viewing',
            count: 15,
            Stakeholder: ['Broadcast Authority', 'Municipality', 'Community Center'],
            description: [
                'Live screening of national championship matches.',
                'Public viewing of cultural ceremony broadcasts.',
                'Community gathering for national day broadcast.',
            ],
            name: ['Championship Live', 'Cultural Ceremony', 'National Day Viewing'],
            sector: ['Broadcasting', 'Community', 'Culture'],
            time: ['18:30', '20:00', '21:00'],
            locations: ['24.7140, 46.6790', '24.7170, 46.6730', '24.7110, 46.6760'],
        },
    ],
    riyadh: [
        {
            cf_859: 'Branding & Flag',
            count: 25,
            Stakeholder: ['Royal Commission', 'Media Authority', 'Ad Agency'],
            description: [
                'City-wide flag installations along main boulevards.',
                'Brand activations at major intersections.',
                'Digital billboard campaign across the capital.',
            ],
            name: ['Boulevard Flags', 'City Brand Activation', 'Digital Campaign'],
            sector: ['Branding', 'Media', 'Culture'],
            time: ['08:00', '10:00', '12:00'],
            locations: ['24.7136, 46.6753', '24.7200, 46.6850', '24.6900, 46.6600'],
        },
        {
            cf_859: 'Drone Show',
            count: 10,
            Stakeholder: ['NEOM Tech', 'Entertainment Authority', 'City Events'],
            description: [
                'Drone show over King Abdullah Financial District.',
                'Drone formation at Riyadh Season opening.',
            ],
            name: ['KAFD Drones', 'Season Opener'],
            sector: ['Technology', 'Entertainment'],
            time: ['21:00', '22:00'],
            locations: ['24.7640, 46.6404', '24.7500, 46.6600'],
        },
        {
            cf_859: 'Fireworks',
            count: 6,
            Stakeholder: ['Riyadh Municipality', 'Events Co.'],
            description: [
                'National Day fireworks at King Fahd Stadium.',
                'New Year celebration fireworks in Al Olaya.',
            ],
            name: ['Stadium Fireworks', 'Al Olaya New Year'],
            sector: ['Entertainment', 'Tourism'],
            time: ['21:30', '00:00'],
            locations: ['24.7519, 46.7273', '24.6974, 46.6823'],
        },
    ],
    jeddah: [
        {
            cf_859: 'Social Media Campaign',
            count: 30,
            Stakeholder: ['Tourism Board', 'Influencers Network', 'Marketing Agency'],
            description: [
                'Hashtag campaign promoting Jeddah waterfront.',
                'Influencer tours of Al-Balad historic district.',
                'User-generated content contest for Jeddah Season.',
            ],
            name: ['#JeddahWaterfront', 'Al-Balad Influencer Tour', 'Jeddah Season UGC'],
            sector: ['Tourism', 'Media', 'Culture'],
            time: ['09:00', '11:00', '14:00'],
            locations: ['21.5433, 39.1728', '21.4858, 39.1925', '21.5000, 39.2000'],
        },
        {
            cf_859: 'Fireworks',
            count: 9,
            Stakeholder: ['Jeddah Municipality', 'Tourism Board'],
            description: [
                'Corniche fireworks for Founding Day.',
                'Floating fireworks barge at the Red Sea.',
            ],
            name: ['Corniche Fireworks', 'Red Sea Celebration'],
            sector: ['Entertainment', 'Tourism'],
            time: ['21:00', '22:30'],
            locations: ['21.5569, 39.1512', '21.5200, 39.1300'],
        },
    ],
};

/** Returns dummy activity_typs for a given city key, falling back to _default. */
function getDummyData(cityKey?: string): any[] {
    if (cityKey && DUMMY_ACTIVITY_TYPES[cityKey]) {
        return DUMMY_ACTIVITY_TYPES[cityKey];
    }
    return DUMMY_ACTIVITY_TYPES['_default'];
}
// ─────────────────────────────────────────────────────────────────────────────


@Component({
    selector: 'app-event-details',
    standalone: true,
    imports: [
        GoogleMapsModule,
        NgForOf,
        SlicePipe,
        NgClass,
        RouterLink
    ],
    templateUrl: './event-details.component.html',
    styleUrl: './event-details.component.scss'
})
export class EventDetailsComponent implements OnInit, OnDestroy {
    isScrolled = false;
    currentTab: string = '';

    @HostListener('window:scroll', [])
    onWindowScroll() {
        this.isScrolled = window.pageYOffset > 50;
    }

    updateYear(newDate: string) {
        localStorage.setItem('date', newDate);
        this.currentTab = localStorage.getItem('date') ?? '';
        this.totalActivities = 0;

        this.activatedRoute.paramMap.subscribe(params => {
            this.currentCityCode = params.get('id');
        });

        if (this.currentCityCode) {
            this.selectedCityData = this.allCities.find(city => city.camelCaseKey === this.currentCityCode);
            this.selectedCityData
                ? this.center = { lat: this.selectedCityData.data_lat, lng: this.selectedCityData.data_lng }
                : this.center = { lat: 23.8859, lng: 45.0792 };
            this.zoom = 8;
        }

        // ── Dummy: replace API call with local data ──────────────────────────
        this.data = getDummyData(this.selectedCityData?.camelCaseKey);
        for (let i = 0; i < this.data.length; i++) {
            this.totalActivities += this.data[i].count;
        }
        // ────────────────────────────────────────────────────────────────────
    }

    allCities = [
        {
            id: "2",
            name: "Makkah",
            data_lng: 39.8262,
            data_lat: 21.4225,
            camelCaseKey: "mekkah",
            img: ['/assets/images/city_details/slider_img/Makkah.svg']
        },
        {
            id: "7",
            name: "Jizan",
            data_lng: 42.7260,
            data_lat: 17.3028,
            camelCaseKey: "jizan",
            img: ['/assets/images/city_details/slider_img/Jizan.svg']
        },
        {
            name: "Jeddah",
            data_lng: 39.1925,
            data_lat: 21.4858,
            camelCaseKey: "jeddah",
            img: ['/assets/images/city_details/slider_img/Jizan.svg']
        },
        {
            id: "11",
            name: "Abha",
            data_lng: 42.9503,
            data_lat: 19.3484,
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
            data_lng: 41.4165,
            data_lat: 20.1605,
            camelCaseKey: "alBaha",
            img: ['/assets/images/city_details/slider_img/Al Bahah.svg']
        },
        {
            id: "4",
            name: "Al Jawf",
            data_lng: 38.3651,
            data_lat: 29.5589,
            camelCaseKey: "jawaf",
            img: ['/assets/images/city_details/slider_img/Al Jawf.svg']
        },
        {
            id: "8",
            name: "Al Hudud ash Shamaliyah",
            data_lng: 43.3124,
            data_lat: 29.2270,
            camelCaseKey: "arar",
            img: ['/assets/images/city_details/slider_img/Al Hudud ash Shamaliyah.svg']
        },
        {
            id: "10",
            name: "Tabuk",
            data_lng: 36.8014,
            data_lat: 27.9146,
            camelCaseKey: "tabuk",
            img: ['/assets/images/city_details/slider_img/slider_1.svg']
        },
        {
            id: "9",
            name: "Ha'il",
            data_lng: 41.7076,
            data_lat: 27.2652,
            camelCaseKey: "hail",
            img: ['/assets/images/city_details/slider_img/Hail.svg']
        },
        {
            id: "12",
            name: "Al Quassim",
            data_lng: 43.2716,
            data_lat: 25.9478,
            camelCaseKey: "buraydah",
            img: ['/assets/images/city_details/slider_img/Al Quassim.svg']
        },
        {
            name: "Taif",
            data_lng: 40.4255,
            data_lat: 21.2854,
            camelCaseKey: "taif",
            img: ['/assets/images/city_details/slider_img/Al Quassim.svg']
        },
        {
            id: "3",
            name: "Al Madinah",
            data_lng: 39.4378,
            data_lat: 24.9279,
            camelCaseKey: "madinah",
            img: ['/assets/images/city_details/slider_img/Al Madinah.svg']
        },
        {
            id: "13",
            name: "Ash Sharqiyah",
            data_lng: 50.1714,
            data_lat: 22.9875,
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
            data_lng: 45.1404,
            data_lat: 23.3432,
            img: [
                '/assets/images/city_details/slider_img/Riyadh1.svg',
                '/assets/images/city_details/slider_img/Riyadh2.svg',
                '/assets/images/city_details/slider_img/Riyadh3.svg',
            ]
        },
        {
            id: "6",
            name: "Najran",
            data_lng: 45.6917,
            data_lat: 18.2931,
            img: ['/assets/images/city_details/slider_img/Najran.svg'],
            camelCaseKey: "najran"
        },
        {
            id: "6",
            name: "Al Ula",
            data_lng: 37.9577,
            data_lat: 26.5296,
            img: ['/assets/images/city_details/slider_img/slider_4.svg'],
            camelCaseKey: "ula"
        },
        { name: "Rafha",             camelCaseKey: "rafha",               img: ['/assets/images/new-cities/Rafha.png'],          data_lng: 43.5786, data_lat: 30.0261 },
        { name: "Turayf",            camelCaseKey: "turayf",              img: ['/assets/images/new-cities/Turayf.png'],         data_lng: 41.0182, data_lat: 29.4004 },
        { name: "Harad",             camelCaseKey: "harad",               img: ['/assets/images/new-cities/Harad.png'],          data_lng: 42.6284, data_lat: 19.4234 },
        { name: "Dammam",            camelCaseKey: "dammam",              img: ['/assets/images/new-cities/Dammam.png'],         data_lng: 49.9777, data_lat: 26.4207 },
        { name: "Salwa",             camelCaseKey: "salwa",               img: ['/assets/images/new-cities/Salwa.png'],          data_lng: 47.8887, data_lat: 25.0575 },
        { name: "Hufuf",             camelCaseKey: "hufuf",               img: ['/assets/images/new-cities/Hufuf.png'],          data_lng: 49.5946, data_lat: 25.3832 },
        { name: "Dhahran",           camelCaseKey: "dhahran",             img: ['/assets/images/new-cities/Dhahran.png'],        data_lng: 50.1325, data_lat: 26.2664 },
        { name: "Jubayl",            camelCaseKey: "jubayl",              img: ['/assets/images/new-cities/xxxxx'],              data_lng: 49.9740, data_lat: 27.0301 },
        { name: "Ras Tanura",        camelCaseKey: "rasTanura",           img: ['/assets/images/new-cities/Ras Tanura.png'],     data_lng: 50.0850, data_lat: 26.5587 },
        { name: "Ras Al Khafji",     camelCaseKey: "rasAlKhafji",         img: ['/assets/images/new-cities/Ras Al Khafji.png'], data_lng: 48.4569, data_lat: 28.4377 },
        { name: "Hafar Al Batin",    camelCaseKey: "hafarAlBatin",        img: ['/assets/images/new-cities/Hafar Al Batin.png'],data_lng: 46.0792, data_lat: 27.3359 },
        { name: "King Khalid Military City", camelCaseKey: "kingKhalidMilitaryCity", img: ['/assets/images/new-cities/xxxxx'], data_lng: 46.2636, data_lat: 27.9500 },
        { name: "Sakaka",            camelCaseKey: "sakaka",              img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.2001, data_lat: 29.9774 },
        { name: "Kaf",               camelCaseKey: "kaf",                 img: ['/assets/images/new-cities/xxxxx'],              data_lng: 38.1267, data_lat: 29.3377 },
        { name: "Haql",              camelCaseKey: "haql",                img: ['/assets/images/new-cities/xxxxx'],              data_lng: 35.4756, data_lat: 28.3593 },
        { name: "Al Bir",            camelCaseKey: "alBir",               img: ['/assets/images/new-cities/xxxxx'],              data_lng: 39.5859, data_lat: 24.6382 },
        { name: "Jubbah",            camelCaseKey: "jubbah",              img: ['/assets/images/new-cities/Jubayl.png'],         data_lng: 40.2657, data_lat: 27.3214 },
        { name: "Khamasin",          camelCaseKey: "khamasin",            img: ['/assets/images/new-cities/xxxxx'],              data_lng: 39.6007, data_lat: 25.0341 },
        { name: "Sulayyil",          camelCaseKey: "sulayyil",            img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.3031, data_lat: 22.7798 },
        { name: "Layla",             camelCaseKey: "layla",               img: ['/assets/images/new-cities/xxxxx'],              data_lng: 39.0200, data_lat: 23.7656 },
        { name: "Halaban",           camelCaseKey: "halaban",             img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.3689, data_lat: 25.6782 },
        { name: "Afif",              camelCaseKey: "afif",                img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.6335, data_lat: 24.4122 },
        { name: "Dawadimi",          camelCaseKey: "dawadimi",            img: ['/assets/images/new-cities/xxxxx'],              data_lng: 41.2762, data_lat: 24.4773 },
        { name: "Sulaymaniyah",      camelCaseKey: "sulaymaniyah",        img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.8650, data_lat: 29.8140 },
        { name: "Majmaah",           camelCaseKey: "majmaah",             img: ['/assets/images/new-cities/xxxxx'],              data_lng: 39.8737, data_lat: 24.7534 },
        { name: "Qalat Bishah",      camelCaseKey: "qalatBishah",         img: ['/assets/images/new-cities/xxxxx'],              data_lng: 40.9076, data_lat: 25.1297 },
        { name: "Khamis Mushayt",    camelCaseKey: "khamisMushayt",       img: ['/assets/images/new-cities/xxxxx'],              data_lng: 42.7445, data_lat: 18.3003 },
        { name: "Unayzah",           camelCaseKey: "unayzah",             img: ['/assets/images/new-cities/xxxxx'],              data_lng: 41.5644, data_lat: 26.0996 },
        { name: "Al Khobar",         camelCaseKey: "alKhobar",            img: ['/assets/images/new-cities/xxxxx'],              data_lng: 50.2047, data_lat: 26.2121 },
        { name: "Muzahmiyah",        camelCaseKey: "muzahmiyah",          img: ['/assets/images/new-cities/xxxxx'],              data_lng: 39.6069, data_lat: 24.8041 },
        { name: "NEOM",              camelCaseKey: "duba",                img: ['/assets/images/new-cities/xxxxx'],              data_lng: 50.1971, data_lat: 26.2172 },
    ];

    map!: google.maps.Map;
    center: google.maps.LatLngLiteral = {lat: 24.7136, lng: 46.6753};
    zoom = 12;
    mapOptions: google.maps.MapOptions = {
        zoomControl: true,
        scrollwheel: true,
        disableDoubleClickZoom: false,
        mapTypeId: 'roadmap',
        fullscreenControl: true,
    };
    data: any;
    totalActivities: number = 0;
    currentCityCode: any;
    selectedCityData: any;

    constructor(private activatedRoute: ActivatedRoute, private mainService: MainService) {}

    ngOnDestroy(): void {}

    ngOnInit(): void {
        this.currentTab = localStorage.getItem('date') ?? '';

        this.activatedRoute.paramMap.subscribe(params => {
            this.currentCityCode = params.get('id');
        });

        if (this.currentCityCode) {
            this.selectedCityData = this.allCities.find(city => city.camelCaseKey === this.currentCityCode);
            this.selectedCityData
                ? this.center = { lat: this.selectedCityData.data_lat, lng: this.selectedCityData.data_lng }
                : this.center = { lat: 23.8859, lng: 45.0792 };
            this.zoom = 8;
        }

        this.fetchData();
    }

    fetchData() {
        // ── Dummy: replace API call with local data ──────────────────────────
        this.data = getDummyData(this.selectedCityData?.camelCaseKey);
        for (let i = 0; i < this.data.length; i++) {
            this.totalActivities += this.data[i].count;
        }
        // ────────────────────────────────────────────────────────────────────
    }

    selectedType: any;
    sourceImage: any;
    selectedTypeActivities: any;

    selectType(item: any) {
        const maxLength = item?.Stakeholder?.length || 0;
        this.selectedType = item;
        this.selectedTypeActivities = [];

        for (let i = 0; i < maxLength; i++) {
            const locationArray = item?.locations && item.locations[i] ? item.locations[i].split(',') : [];
            const lat = locationArray.length > 0 ? parseFloat(locationArray[0].trim()) : null;
            const lng = locationArray.length > 1 ? parseFloat(locationArray[1].trim()) : null;
            this.selectedTypeActivities.push({
                cf_859: item?.cf_859 || '',
                description: item?.description && item.description[i] ? item.description[i] : 'N/A',
                stakeholder: item?.Stakeholder && item.Stakeholder[i] ? item.Stakeholder[i] : 'N/A',
                sector: item?.sector && item.sector[i] ? item.sector[i] : 'N/A',
                name: item?.name && item.name[i] ? item.name[i] : 'N/A',
                time: item?.time && item.time[i] ? item.time[i] : 'N/A',
                coordinates: { lat, lng },
                index: i
            });
        }

        console.log(this.selectedType.cf_859);
        this.sourceImage = '';
        if (this.checkKeywords(['brand', 'flag'])) {
            this.sourceImage = '/assets/images/tags/branding.png';
        } else if (this.checkKeywords(['drone'])) {
            this.sourceImage = '/assets/images/tags/drone-show.svg';
        } else if (this.checkKeywords(['collaboration'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/user_4.svg';
        } else if (this.checkKeywords(['digital'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/user_9.svg';
        } else if (this.checkKeywords(['firework'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/fireworks.png';
        } else if (this.checkKeywords(['physical'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/user_8.svg';
        } else if (this.checkKeywords(['social'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/social.svg';
        } else if (this.checkKeywords(['vr'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/Booth & VR_1.png';
        } else if (this.checkKeywords(['sport', 'shirt', 'football'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/Sports Activities.png';
        } else if (this.checkKeywords(['celebratory'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/Celeboratory events.png';
        } else if (this.checkKeywords(['light'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/lighting fixture.png';
        } else if (this.checkKeywords(['installation', 'art'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/Installations & artworks_2.png';
        } else if (this.checkKeywords(['fan'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/Fanzone.png';
        } else if (this.checkKeywords(['internal'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/internal events.png';
        } else if (this.checkKeywords(['software'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/software.png';
        } else if (this.checkKeywords(['announcement'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/announcement moment.png';
        } else if (this.checkKeywords(['out of home'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/outofhome.png';
        } else if (this.checkKeywords(['competition'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/competitions.png';
        } else if (this.checkKeywords(['public'])) {
            this.sourceImage = '/assets/images/city_details/user_sliders/public viewing.png';
        } else {
            const defaultImages = this.getCityImg(this.selectedCityData.name);
            if (defaultImages) {
                this.sourceImage = defaultImages[0];
            }
        }

        this.setInitialIndex();
        this.loadMarkers();
        this.selectedCityData
            ? this.center = { lat: this.selectedCityData.data_lat, lng: this.selectedCityData.data_lng }
            : this.center = { lat: 23.8859, lng: 45.0792 };
        this.zoom = 8;
    }

    checkKeywords(keywords: string[]): boolean {
        return keywords.some(keyword => this.selectedType.cf_859.toLowerCase().includes(keyword.toLowerCase()));
    }

    selectedIndex: any;
    selectedItemToView: any;
    isCarouselDisabled: boolean = false;

    navigateCarousel(direction: string) {
        const totalItems = this.selectedTypeActivities.length;
        this.isCarouselDisabled = true;
        if (direction === 'next') {
            this.selectedIndex = (this.selectedIndex + 1) % totalItems;
        } else if (direction === 'prev') {
            this.selectedIndex = (this.selectedIndex - 1 + totalItems) % totalItems;
        }
        this.selectedItemToView = this.selectedTypeActivities[this.selectedIndex];
        this.selectMarkerFromSlider(this.selectedItemToView);
        this.loadMarkers();
        setTimeout(() => { this.isCarouselDisabled = false; }, 500);
    }

    setInitialIndex() {
        this.selectedIndex = 0;
        this.selectedItemToView = this.selectedTypeActivities[this.selectedIndex];
    }

    getCityImg(selectedCityName: string) {
        const selectedCity = this.allCities.find(city => city.name === selectedCityName);
        return selectedCity ? selectedCity.img : ['/assets/images/city_details/slider_img/slider_1.svg'];
    }

    markerPositions: any[] = [];
    defaultMarkerOptions     = { icon: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png' };
    alternativeMarkerOptions = { icon: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png' };

    loadMarkers(): void {
        this.markerPositions = this.selectedTypeActivities.map((activity: any) => ({
            lat: activity.coordinates.lat,
            lng: activity.coordinates.lng,
            label: `${activity.name} - ${activity.stakeholder}`,
            title: `${activity.index}`,
            markerOptions: this.getMarkerOptions(activity.index)
        }));
    }

    getMarkerOptions(index: number) {
        return index === this.selectedIndex ? this.defaultMarkerOptions : this.alternativeMarkerOptions;
    }

    selectMarkerFromMap(marker: any) {
        this.selectedIndex = +marker.title;
        this.loadMarkers();
        this.center = { lat: marker.lat, lng: marker.lng };
        this.zoom = 15;
        setTimeout(() => {
            const carousel = document.querySelector('#userCardContainer') as any;
            if (carousel) {
                const carouselItems = carousel.querySelectorAll('.carousel-item');
                if (carouselItems[this.selectedIndex]) {
                    carouselItems.forEach((item: any) => item.classList.remove('active'));
                    carouselItems[this.selectedIndex].classList.add('active');
                }
            }
        });
    }

    selectMarkerFromSlider(marker: any) {
        this.center = { lat: marker.coordinates.lat, lng: marker.coordinates.lng };
        this.zoom = 15;
    }
}