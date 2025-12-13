import { Component } from '@angular/core';
import * as XLSX from 'xlsx';
import { HttpClient } from '@angular/common/http';
import { forkJoin } from 'rxjs';
import { SharedServiceService } from '../shared/shared-service.service';
import { Router } from '@angular/router';
import { SentimentRecord } from '../model/SentimentRecord';

@Component({
  selector: 'app-data-input',
  templateUrl: './data-input.component.html',
  styleUrls: ['./data-input.component.css']
})
export class DataInputComponent {
  allRows: any[] = [];
  firstFiveRows: any[] = [];
  sentimentResults: any[] = [];
  mergedEntries: any[] = [];
  loading: boolean = false;

  constructor(private http: HttpClient, private sharedService: SharedServiceService,
    private router: Router
  ) {}

  onFileChange(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();
    
    reader.onload = (e: any) => {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });

      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];

      const jsonData = XLSX.utils.sheet_to_json(sheet); // all contents

      this.allRows = jsonData; // store all rows
      this.firstFiveRows = jsonData.slice(0, 5); // first 5 for preview
    };

    reader.readAsArrayBuffer(file);
  }

generateSentiment() {
  if (this.allRows.length === 0) return;

  this.loading = true;

  const requests = this.allRows.map(row => {
    const feedback =
      row?.Feedback || row?.feedback || JSON.stringify(row);

    return this.http.post<any>(
      'http://127.0.0.1:5000/generate_sentiment_analysis',
      { feedback }
    );
  });

  // ⛔ forkJoin waits until ALL calls finish
  forkJoin(requests).subscribe({
    next: (responses) => {

      // 🚨 IMPORTANT: responses are ACTUAL API DATA
      const parsedResults = responses.map(r =>
        typeof r === 'string'
          ? JSON.parse(r)
          : r?.sentiment_analysis
            ? JSON.parse(r.sentiment_analysis)
            : r
      );

      // ✅ store REAL data, not observables
      this.sharedService.setAnalysis(parsedResults);

      this.router.navigate(['/sentiment-dashboard'])
        .finally(() => this.loading = false);
    },
    error: err => {
      console.error('API failed', err);
      this.loading = false;
    }
  });
}
}