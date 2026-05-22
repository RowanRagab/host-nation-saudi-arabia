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
import { FooterComponent } from "../../../layout/footer/footer.component";

// ── Dummy data ────────────────────────────────────────────────────────────────
const DUMMY_RESPONSE = {
  data: {
    cities: [
      { name: 'New York',   code: 'NYC', count: 142 },
      { name: 'London',     code: 'LON', count: 118 },
      { name: 'Dubai',      code: 'DXB', count:  97 },
      { name: 'Paris',      code: 'PAR', count:  85 },
      { name: 'Singapore',  code: 'SIN', count:  73 },
      { name: 'Tokyo',      code: 'TYO', count:  61 },
      { name: 'Cairo',      code: 'CAI', count:  54 },
    ],
    chart_data: {
      'x-axis': [
        'Egypt', 'Saudi Arabia', 'UAE', 'Kuwait',
        'Qatar', 'Jordan', 'USA', 'UK', 'Germany', 'France',
      ],
      'y-axis': [320, 280, 245, 198, 175, 160, 140, 115, 95, 78],
    },
  },
};
// ─────────────────────────────────────────────────────────────────────────────

@Component({
  selector: 'app-main-map',
  standalone: true,
  imports: [CommonModule, HttpClientModule, MapContentComponent, FooterComponent],
  templateUrl: './main-map.component.html',
  styleUrls: ['./main-map.component.scss'],
  providers: [MainService],
})
export class MainMapComponent implements OnDestroy, OnInit {
  private root!: am5.Root;
  currentDay: string = '';
  currentMonth: string = '';
  currentYear: string = '';
  isScrolled = false;
  currentTab: string = '';

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private zone: NgZone,
    private _mainServ: MainService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.currentTab = localStorage.getItem('date') ?? '';
    const now = new Date();
    this.currentDay   = now.getDate().toString();
    this.currentMonth = now.toLocaleString('default', { month: 'short' });
    this.currentYear  = now.getFullYear().toString();
    this.loadDummyData();
  }

  // Run the function only in the browser
  browserOnly(f: () => void) {
    if (isPlatformBrowser(this.platformId)) {
      this.zone.runOutsideAngular(() => {
        f();
      });
    }
  }

  chartData: { country: string; value: number }[] = [];
  activities: any;
  activeCities: any;

  /** Shared helper – maps the dummy (or any compatible) response object
   *  into the component's state and re-draws the chart. */
  private applyResponse(res: typeof DUMMY_RESPONSE) {
    this.activities    = res.data;
    this.activeCities  = res.data.cities;

    this.chartData = res.data.chart_data['x-axis']
      .map((country, index) => ({
        country,
        value: res.data.chart_data['y-axis'][index],
      }))
      .reverse();

    this.initializeChart();
  }

  /** Replaces the former getAllCountries() API call with dummy data. */
  loadDummyData() {
    this.applyResponse(DUMMY_RESPONSE);
  }

  /** Replaces the former updateYear() API call with filtered dummy data.
   *  Swap the body of this method for a real HTTP call whenever ready. */
  updateYear(newDate: string) {
    console.log('Selected date:', newDate);
    localStorage.setItem('date', newDate);
    this.currentTab = newDate;

    // Simulate per-date variation by slightly shuffling the y-axis values
    const shuffled = [...DUMMY_RESPONSE.data.chart_data['y-axis']]
      .map(v => Math.max(10, v + Math.floor((Math.random() - 0.5) * 60)));

    const simulatedResponse = {
      data: {
        ...DUMMY_RESPONSE.data,
        chart_data: {
          ...DUMMY_RESPONSE.data.chart_data,
          'y-axis': shuffled,
        },
      },
    };

    this.applyResponse(simulatedResponse);
  }

  initializeChart() {
    this.browserOnly(() => {
      // Dispose of any existing chart instance
      if (this.root) {
        this.root.dispose();
      }

      const chartContainer = document.getElementById('chartcard');
      if (!chartContainer) {
        console.error('Chart container not found');
        return;
      }

      let root = am5.Root.new('chartcard');

      const myTheme = am5.Theme.new(root);
      myTheme.rule('Label').setAll({
        fill: am5.color('#fff'),
        fontSize: '12px',
      });

      root.setThemes([am5themes_Animated.new(root), myTheme]);

      let chart = root.container.children.push(
        am5xy.XYChart.new(root, {
          panX: true,
          panY: true,
          wheelX: 'panY',
          wheelY: 'zoomY',
          pinchZoomY: true,
        }),
      );

      let cursor = chart.set('cursor', am5xy.XYCursor.new(root, {}));
      cursor.lineX.set('visible', false);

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
          categoryField: 'country',
          renderer: yRenderer,
          tooltip: am5.Tooltip.new(root, {}),
        }),
      );

      let xAxis = chart.xAxes.push(
        am5xy.ValueAxis.new(root, {
          maxDeviation: 0.3,
          renderer: am5xy.AxisRendererX.new(root, { strokeOpacity: 0.1 }),
        }),
      );

      let series = chart.series.push(
        am5xy.ColumnSeries.new(root, {
          name: 'Series 1',
          xAxis: xAxis,
          yAxis: yAxis,
          valueXField: 'value',
          categoryYField: 'country',
          tooltip: am5.Tooltip.new(root, { labelText: '{valueX}' }),
        }),
      );

      series.columns.template.setAll({
        cornerRadiusBL: 5,
        cornerRadiusBR: 5,
        strokeOpacity: 0,
      });

      series.columns.template.adapters.add('fill', (fill, target) => {
        const columnIndex = series.columns.indexOf(target);
        return columnIndex % 2 === 0
          ? am5.color('#2e3569')
          : am5.color('#a154a1');
      });

      yAxis.data.setAll(this.chartData);
      series.data.setAll(this.chartData);

      series.bullets.push(() => {
        return am5.Bullet.new(root, {
          locationX: 1,
          field: 'open',
          sprite: am5.Label.new(root, {
            text: '{valueX}',
            centerX: am5.p50,
            centerY: am5.p50,
            populateText: true,
            fontSize: '10px',
            fill: am5.color('#ffffff'),
            paddingLeft: 35,
          }),
        });
      });

      series.appear(500);
      chart.appear(500, 50);

      this.root = root;
    });
  }

  ngOnDestroy() {
    this.browserOnly(() => {
      if (this.root) {
        this.root.dispose();
      }
    });
  }
}