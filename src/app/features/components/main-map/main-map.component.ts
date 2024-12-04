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

@Component({
  selector: 'app-main-map',
  standalone: true,
  imports: [CommonModule, HttpClientModule , MapContentComponent],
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

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }
  updateYear(newDate: string) {
    console.log(newDate);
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
  getAllCountries() {
    const url = `vtiger-potential/home_counters`;
    this._mainServ.getCountries().subscribe(res => {
      this.activities = res.data;
      this.chartData = res.data.chart_data["x-axis"].map((country: any, index: number) => ({
        country,
        value: res.data.chart_data["y-axis"][index],
      }));
      console.log(this.chartData);
      this.initializeChart();
    });
  }
  initializeChart() {
    this.browserOnly(() => {
      let root = am5.Root.new("chartcard");

      // Set themes
      const myTheme = am5.Theme.new(root);

      myTheme.rule("Label").setAll({
        fill: am5.color("#fff"),
        fontSize: "10px",
      });

      // Set themes
      root.setThemes([
        am5themes_Animated.new(root),
        myTheme, // Add the custom theme
      ]);
      let chart = root.container.children.push(am5xy.XYChart.new(root, {
        panX: true,
        panY: true,
        wheelX: "panX",
        wheelY: "zoomX",
        pinchZoomX: true,
        paddingLeft: 0,
        paddingRight: 1,
      }));

      let cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
      cursor.lineY.set("visible", false);

      let xRenderer = am5xy.AxisRendererX.new(root, { minGridDistance: 30 });
      xRenderer.labels.template.setAll({
        rotation: -60,
        centerY: am5.p0,
        centerX: am5.p0,
        paddingRight: 15,
      });

      let xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
        maxDeviation: 0.3,
        categoryField: "country",
        renderer: xRenderer,
        tooltip: am5.Tooltip.new(root, {}),
      }));

      let yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
        maxDeviation: 0.3,
        renderer: am5xy.AxisRendererY.new(root, { strokeOpacity: 0.1 }),
      }));

      let series = chart.series.push(am5xy.ColumnSeries.new(root, {
        name: "Series 1",
        xAxis: xAxis,
        yAxis: yAxis,
        valueYField: "value",
        categoryXField: "country",
        tooltip: am5.Tooltip.new(root, { labelText: "{valueY}" }),
      }));

      series.columns.template.setAll({ cornerRadiusTL: 5, cornerRadiusTR: 5, strokeOpacity: 0 });
      series.columns.template.adapters.add("fill", (fill, target) => {
        const columnIndex = series.columns.indexOf(target);
        return columnIndex % 2 === 0 ? am5.color("#2e3569") : am5.color("#a154a1");
      });

      xAxis.data.setAll(this.chartData);
      series.data.setAll(this.chartData);

      series.appear(1000);
      chart.appear(1000, 100);

      this.root = root; // Save root reference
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
