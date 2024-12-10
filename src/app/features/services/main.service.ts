import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class MainService {
  private dateSubject = new BehaviorSubject<string>('');
  date$ = this.dateSubject.asObservable();

  constructor(private _http: HttpClient) {}

  // Existing methods
  getCountries(day=""): Observable<any> {
    return this._http.get(`${environment.apiUrl}vtiger-potential/home_counters?date=${day}`);
  }

  getDetails(city: any,date: string): Observable<any> {
    if(date){
      return this._http.get(`${environment.apiUrl}vtiger-potential/get-activity-by-city?city=${city}&date=${date}`);
    } else {
      return this._http.get(`${environment.apiUrl}vtiger-potential/get-activity-by-city?city=${city}`);
    }
  }

  // New method to update date
  updateDate(newDate: string): void {
    this.dateSubject.next(newDate);
  }

}
