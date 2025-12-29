import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from 'app/models/User';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TirageServiceService {

  private apiUrl = 'http://localhost:8085/api/v1/auth/tiragesss';
  
  private apiUrll = 'http://localhost:8085/api/v1/auth';
  



  constructor(private http: HttpClient) {}

  /*getStudents(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }*/

  lancerTirage() {
    return this.http.post<any>(`${this.apiUrl}`, {});
  }

  getLastTirage() {
    return this.http.get<any>(`${this.apiUrll}/last`);
  }


}
