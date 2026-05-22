import {Component, Input,} from '@angular/core';
import {Router} from '@angular/router';
import {MainService} from '../../services/main.service';

@Component({
  selector: 'app-map-content',
  standalone: true,
  imports: [],
  templateUrl: './map-content.component.html',
  styleUrl: './map-content.component.scss',
  providers: [MainService]
})
export class MapContentComponent {
  cities = [
    {
      name: "Arar",
      camelCaseKey: "arar",
      areas: [
        {name: "Arar", camelCaseKey: "arar"},
        {name: "Rafha", camelCaseKey: "rafha"},
        {name: "Turayf", camelCaseKey: "turayf"}
      ]
    },
    {
      name: "Dammam",
      camelCaseKey: "dammam",
      areas: [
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
        {name: "Al Khobar", camelCaseKey: "alkhobar"},
      ]
    },
    {
      name: "Sakaka",
      camelCaseKey: "sakaka",
      areas: [
        {name: "Sakaka", camelCaseKey: "sakaka"},
        {name: "Kaf", camelCaseKey: "kaf"},
        {name: "Jawaf", camelCaseKey: "jawaf"},
        {name: "Haql", camelCaseKey: "haql"},
        {name: "Al Bir", camelCaseKey: "alBir"}
      ]
    },
    {
      name: "Hail",
      camelCaseKey: "hail",
      areas: [
        {name: "Hail", camelCaseKey: "hail"},
        {name: "Baqa", camelCaseKey: "baqa"},
        {name: "Jubbah", camelCaseKey: "jubbah"}
      ]
    },
    {
      name: "Riyadh",
      camelCaseKey: "riyadh",
      areas: [
        {name: "Riyadh", camelCaseKey: "riyadh"},
        {name: "Khamasin", camelCaseKey: "khamasin"},
        {name: "Sulayyil", camelCaseKey: "sulayyil"},
        {name: "Layla", camelCaseKey: "layla"},
        {name: "Halaban", camelCaseKey: "halaban"},
        {name: "Afif", camelCaseKey: "afif"},
        {name: "Dawadimi", camelCaseKey: "dawadimi"},
        {name: "Sulaymaniyah", camelCaseKey: "sulaymaniyah"},
        {name: "Majmaah", camelCaseKey: "majmaah"}
      ]
    },
    {
      name: "Najran",
      camelCaseKey: "najran",
      areas: [
        {name: "Najran", camelCaseKey: "najran"},
        {name: "Sharawrah", camelCaseKey: "sharawrah"}
      ]
    },
    {
      name: "Abha",
      camelCaseKey: "abha",
      areas: [
        {name: "Abha", camelCaseKey: "abha"},
        {name: "Qalat Bishah", camelCaseKey: "qalatBishah"},
        {name: "Khamis Mushayt", camelCaseKey: "khamisMushayt"}
      ]
    },
    {
      name: "Buraydah",
      camelCaseKey: "buraydah",
      areas: [
        {name: "Buraydah", camelCaseKey: "buraydah"},
        {name: "Unayzah", camelCaseKey: "unayzah"}
      ]
    },
    {
      name: "Jizan",
      camelCaseKey: "jizan",
      areas: [
        {name: "Jizan", camelCaseKey: "jizan"}
      ]
    },
    {
      name: "Al Baha",
      camelCaseKey: "alBaha",
      areas: [
        {name: "Al Baha", camelCaseKey: "alBaha"}
      ]
    },
    {
      name: "Mekkah",
      camelCaseKey: "mekkah",
      areas: [
        {name: "Mekkah", camelCaseKey: "mekkah"},
        {name: "Rabigh", camelCaseKey: "rabigh"},
        {name: "Jeddah", camelCaseKey: "jeddah"},
        {name: "Qunfudhah", camelCaseKey: "qunfudhah"},
        {name: "Taif", camelCaseKey: "taif"},
        {name: "Rawdah", camelCaseKey: "rawdah"},
        {name: "Zalim", camelCaseKey: "zalim"}
      ]
    },
    {
      name: "Madinah",
      camelCaseKey: "madinah",
      areas: [
        {name: "Madinah", camelCaseKey: "madinah"},
        {name: "Ula", camelCaseKey: "ula"},
        {name: "Yanbu Al Bahr", camelCaseKey: "yanbuAlBahr"},
        {name: "Badr Hunayn", camelCaseKey: "badrHunayn"}
      ]
    },
    {
      name: "Tabuk",
      camelCaseKey: "tabuk",
      areas: [
        {name: "Tayma", camelCaseKey: "tayma"},
        {name: "Tabuk", camelCaseKey: "tabuk"},
        {name: "Duba", camelCaseKey: "duba"},
        {name: "Wajh", camelCaseKey: "wajh"},
        {name: "Umm Lajj", camelCaseKey: "ummLajj"}
      ]
    }
  ];
  selectedCity: any;
  selectedArea: any;
  @Input() activeCities: any;

  constructor(
    private router: Router
  ) {
  }


  searchCityOrArea(key: string): boolean {
    for (const city of this.cities) {
      if (city.camelCaseKey === key) {
        this.selectedCity = city.camelCaseKey;
        this.selectedArea = null;
        return true;
      }

      for (const area of city.areas) {
        if (area.camelCaseKey === key) {
          this.selectedCity = city.camelCaseKey;
          this.selectedArea = area.camelCaseKey;
          return true;
        }
      }
    }
    this.selectedCity = null;
    this.selectedArea = null;
    return false;
  }

  onMouseEnter(key: string): void {
    this.searchCityOrArea(key);

  }

  /**
   * Handles mouse leave event and resets the selection.
   */
  onMouseLeave(): void {
    this.selectedCity = null;
    this.selectedArea = null;
  }

  selectArea(key: string): void {
    console.log(key);
    this.router.navigate([`/event-details/${key}`]);
  }

}
