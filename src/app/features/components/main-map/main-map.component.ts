import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import {
  AfterViewInit, ChangeDetectorRef,
  Component, HostListener,
  Inject,
  NgZone,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  ViewEncapsulation
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

// amCharts imports
import * as am5 from '@amcharts/amcharts5';
import * as am5xy from '@amcharts/amcharts5/xy';
import am5themes_Animated from '@amcharts/amcharts5/themes/Animated';

import { MapContentComponent } from '../map-content/map-content.component';
import { MainService } from '../../services/main.service';
import {FooterComponent} from "../../../layout/footer/footer.component";

@Component({
  selector: 'app-main-map',
  standalone: true,
    imports: [CommonModule, HttpClientModule, MapContentComponent, FooterComponent],
  templateUrl: './main-map.component.html',
  styleUrls: ['./main-map.component.scss'],
  providers:[MainService]
})
export class MainMapComponent implements  OnDestroy , OnInit {
  private root!: am5.Root;
  currentDay: string = '';
  currentMonth: string = '';
  currentYear: string = '';
  isScrolled = false;
  currentTab:string='';

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }
  constructor(@Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone, private _mainServ:MainService, private cdr: ChangeDetectorRef) {
  }
  ngOnInit(): void {
    // this._mainServ.updateDate("2024-12-01"); // Example update
    // this._mainServ.date$.subscribe((date: any) => {
    //   this.cdr.detectChanges();
    //   console.log('Date changed:', date);
    //   setTimeout(() => {
    //     console.log('Date changed:', date);
    //   }, 30000);
    // });

    this.currentTab = localStorage.getItem('date') ?? '';
    const now = new Date();
    this.currentDay = now.getDate().toString();
    this.currentMonth = now.toLocaleString('default', { month: 'short' }); // 'Dec'
    this.currentYear = now.getFullYear().toString();
    this.getAllCountries()
  }

  // Run the function only in the browser
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => {
        f();
      });
    }
  }

  chartData = [];
  activities:any;
  activeCities:any;
  getAllCountries() {
    const url = `vtiger-potential/home_counters`;
    this._mainServ.getCountries().subscribe(res => {
      this.activities = res.data;
      this.activeCities = res.data.cities;
      console.log(this.activeCities)
      this.chartData = res.data.chart_data["x-axis"].map((country: any, index: number) => ({
        country,
        value: res.data.chart_data["y-axis"][index],
      })).reverse();
      this.initializeChart();
    });
  }

  updateYear(newDate: string) {
    console.log(newDate);
    localStorage.setItem('date',newDate);
    this.currentTab = localStorage.getItem('date') ?? '';
    const url = `vtiger-potential/home_counters?date=${newDate}`;
    this._mainServ.getCountries(newDate).subscribe(res => {
      this.activities = res.data;
      this.activeCities = res.data.cities;
      console.log(this.activeCities)
      this.chartData = res.data.chart_data["x-axis"].map((country: any, index: number) => ({
        country,
        value: res.data.chart_data["y-axis"][index],
      })).reverse();
      this.initializeChart();
    });
  }

  initializeChart() {
    this.browserOnly(() => {
      // Dispose of any existing chart instance
      if (this.root) {
        this.root.dispose();
      }
  
      // Check if the chart container exists
      const chartContainer = document.getElementById("chartcard");
      if (!chartContainer) {
        console.error("Chart container not found");
        return;
      }
  
      // Initialize the chart
      let root = am5.Root.new("chartcard");
  
      // Set themes
      const myTheme = am5.Theme.new(root);
  
      myTheme.rule("Label").setAll({
        fill: am5.color("#fff"),
        fontSize: "12px",
      });
  
      root.setThemes([am5themes_Animated.new(root), myTheme]);
  
      // Create the chart container
      let chart = root.container.children.push(
        am5xy.XYChart.new(root, {
          panX: true,
          panY: true,
          wheelX: "panY",
          wheelY: "zoomY",
          pinchZoomY: true,
        })
      );
  
      let cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
      cursor.lineX.set("visible", false);
  
      // Create a category axis on the Y-axis for horizontal bars
      let yRenderer = am5xy.AxisRendererY.new(root, { minGridDistance: 10 });
      yRenderer.labels.template.setAll({
        rotation: 0,
        centerY: am5.p50,
        centerX: am5.p0,
        paddingRight: 10,
      });
  
      let yAxis = chart.yAxes.push(
        am5xy.CategoryAxis.new(root, {
          maxDeviation: 0.3,
          categoryField: "country",
          renderer: yRenderer,
          tooltip: am5.Tooltip.new(root, {}),
        })
      );
  
      // Create a value axis on the X-axis for horizontal bars
      let xAxis = chart.xAxes.push(
        am5xy.ValueAxis.new(root, {
          maxDeviation: 0.3,
          renderer: am5xy.AxisRendererX.new(root, { strokeOpacity: 0.1 }),
        })
      );
  
      // Create the series
      let series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: "Series 1",
          xAxis: xAxis,
          yAxis: yAxis,
          valueXField: "value", // Switch to valueXField
          categoryYField: "country", // Switch to categoryYField
          tooltip: am5.Tooltip.new(root, { labelText: "{valueX}" }),
        })
      );
  
      series.columns.template.setAll({
        cornerRadiusBL: 5,
        cornerRadiusBR: 5,
        strokeOpacity: 0,
      });
  
      // Alternate colors for the bars
      series.columns.template.adapters.add("fill", (fill, target) => {
        const columnIndex = series.columns.indexOf(target);
        return columnIndex % 2 === 0
          ? am5.color("#2e3569")
          : am5.color("#a154a1");
      });
  
      // Set data for the chart
      yAxis.data.setAll(this.chartData);
      series.data.setAll(this.chartData);
  
      series.bullets.push(() => {
        return am5.Bullet.new(root, {
          locationX: 1,
          field: "open",
          sprite: am5.Label.new(root, {
            text: "{valueX}",
            centerX: am5.p50,
            centerY: am5.p50,
            populateText: true,
            fontSize: "10px",
            fill: am5.color("#ffffff"),
            paddingLeft: 35,
          }),
        });
      });
  
      // Animate the chart
      series.appear(500);
      chart.appear(500, 50);
  
      // Save the root instance
      this.root = root;
    });
  }
  

  ngOnDestroy() {
    // Clean up chart when the component is removed
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }
}
