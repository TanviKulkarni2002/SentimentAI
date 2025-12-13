import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedServiceService {

  constructor() { }

  // Analysis
  private generatedAnalysisSource = new BehaviorSubject<any>(null);
  currentGeneratedTestCases = this.generatedAnalysisSource.asObservable();

  setAnalysis(analysis: any) {
    this.generatedAnalysisSource.next(analysis);
    console.log("new json: ", analysis);
  }
}
