import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class MainService {

  constructor(private _http:HttpClient) { }
  getCountries():Observable<any>{
    return this._http.get(`${environment.apiUrl}vtiger-potential/home_counters`)
  }
  getDetails(city:any):Observable<any>{
    return this._http.get(`${environment.apiUrl}vtiger-potential/get-activity-by-city?city=${city}`)
  }
}
