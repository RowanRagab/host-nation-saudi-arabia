import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { AfterViewInit, Component, Inject, NgZone, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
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
  constructor(@Inject(PLATFORM_ID) private platformId: Object, private zone: NgZone, private _mainServ:MainService) {}
  ngOnInit(): void {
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

//   ngAfterViewInit() {
//     // Chart code goes in here
//     this.browserOnly(() => {
//       let root = am5.Root.new("chartcard");
// console.log(root);

// // Set themes
// // https://www.amcharts.com/docs/v5/concepts/themes/
// root.setThemes([
//   am5themes_Animated.new(root)
// ]);
// const myTheme = am5.Theme.new(root);

// myTheme.rule("Label").setAll({
//   fill: am5.color('#fff'),
//   fontSize: "10px"
// });

// root.setThemes([
//   am5themes_Animated.new(root),
//   myTheme
// ]);
// // Create chart
// // https://www.amcharts.com/docs/v5/charts/xy-chart/
// let chart = root.container.children.push(am5xy.XYChart.new(root, {
//   panX: true,
//   panY: true,
//   wheelX: "panX",
//   wheelY: "zoomX",
//   pinchZoomX: true,
//   paddingLeft:0,
//   paddingRight:1
// }));

// // Add cursor
// // https://www.amcharts.com/docs/v5/charts/xy-chart/cursor/
// let cursor = chart.set("cursor", am5xy.XYCursor.new(root, {}));
// cursor.lineY.set("visible", false);


// // Create axes
// // https://www.amcharts.com/docs/v5/charts/xy-chart/axes/
// let xRenderer = am5xy.AxisRendererX.new(root, { 
//   minGridDistance: 30, 
//   minorGridEnabled: true
// });

// xRenderer.labels.template.setAll({
//   rotation: -60,
//   centerY: am5.p50,
//   centerX: am5.p100,
//   paddingRight: 15
// });

// xRenderer.grid.template.setAll({
//   location: 1
// })

// let xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
//   maxDeviation: 0.3,
//   categoryField: "country",
//   renderer: xRenderer,
//   tooltip: am5.Tooltip.new(root, {})
// }));

// let yRenderer = am5xy.AxisRendererY.new(root, {
//   strokeOpacity: 0.1
// })

// let yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
//   maxDeviation: 0.3,
//   renderer: yRenderer
// }));

// // Create series
// // https://www.amcharts.com/docs/v5/charts/xy-chart/series/
// let series = chart.series.push(am5xy.ColumnSeries.new(root, {
//   name: "Series 1",
//   xAxis: xAxis,
//   yAxis: yAxis,
//   valueYField: "value",
//   sequencedInterpolation: true,
//   categoryXField: "country",
//   tooltip: am5.Tooltip.new(root, {
//     labelText: "{valueY}"
//   })
// }));

// series.columns.template.setAll({ cornerRadiusTL: 5, cornerRadiusTR: 5, strokeOpacity: 0 });
// series.columns.template.adapters.add("fill", function (fill, target) {
//   // Use the index of the column in the series to apply colors
//   const columnIndex = series.columns.indexOf(target);
//   return columnIndex % 2 === 0 ? am5.color("#2e3569") : am5.color("#a154a1") ;
// });
// // Set data
// xAxis.data.setAll(this.chartData);
// series.data.setAll(this.chartData);


// // Make stuff animate on load
// // https://www.amcharts.com/docs/v5/concepts/animations/
// series.appear(1000);
// chart.appear(1000, 100);
//       this.root = root;
//     });
//   }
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