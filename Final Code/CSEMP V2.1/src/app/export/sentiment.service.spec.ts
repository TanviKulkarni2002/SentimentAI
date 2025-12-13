import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class sentimentService {

  private apiUrl = 'http://127.0.0.1:5000/generate_sentiment_analysis';

  constructor(private http: HttpClient) { }

  // Accepts a payload, defaults to empty object
  getSentiment(payload: any = {}): Observable<any> {
    return this.http.post<any>(this.apiUrl, payload);
  }
}