import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SentimentAnalysisService {

  private apiUrl = 'http://127.0.0.1:5000/generate_sentiment_analysis';

  // store all results
  public sentimentResults: any[] = [];

  constructor(private http: HttpClient) {}

  analyzeFeedback(feedback: string): Observable<any> {
    const payload = { feedback: feedback };   // <--- REQUIRED PAYLOAD

    return this.http.post<any>(this.apiUrl, payload, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' })
    });
  }

  saveResult(feedback: string, sentiment: string) {
    this.sentimentResults.push({
      feedback: feedback,
      sentiment: sentiment,
      timestamp: new Date().toISOString()
    });
  }
}