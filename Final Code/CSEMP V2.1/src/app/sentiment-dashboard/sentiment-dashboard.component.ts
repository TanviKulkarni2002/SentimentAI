import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartOptions, ChartType } from 'chart.js';
import { SharedServiceService } from '../shared/shared-service.service';
import { lastValueFrom } from 'rxjs';
import { SentimentRecord } from '../model/SentimentRecord';

interface AggregateStats {
  totalFeedbacks: number;
  positiveCount: number;
  negativeCount: number;
  neutralCount: number;
  avgScore: number;
  positivePct: number;
  negativePct: number;
  neutralPct: number;
  topThemes: string[];
  topEmotions: string[];
  topKeywords: { text: string; weight: number }[];
  quickInsights: string[];
}

@Component({
  selector: 'app-sentiment-dashboard',
  templateUrl: './sentiment-dashboard.component.html',
  styleUrls: ['./sentiment-dashboard.component.css'],
})
export class SentimentDashboardComponent implements OnInit {
  private analysisSubscription: any;

  loading = false;
  lastUpdated = new Date();

  filters = {
    query: '',
    fromDate: '',
    toDate: '',
    sentimentType: '',
    theme: '',
  };

  mergedEntries: SentimentRecord[] = [];
  selectedEntry: SentimentRecord | null = null;

  aggregateStats: AggregateStats = {
    totalFeedbacks: 0,
    positiveCount: 0,
    negativeCount: 0,
    neutralCount: 0,
    avgScore: 0,
    positivePct: 0,
    negativePct: 0,
    neutralPct: 0,
    topThemes: [],
    topEmotions: [],
    topKeywords: [],
    quickInsights: [],
  };

  constructor(private sharedService: SharedServiceService) {}

// Function to get all emotions from mergedEntries - Pos and Neg filtered
getPosEmotions(): string[] {
  let filteredData1 = this.mergedEntries.filter((f) => f.sentiment.includes('Positive'))
  if (!filteredData1 || filteredData1.length === 0) return [];

  // Flatten all emotion arrays into a single array
  return filteredData1
    .flatMap(entry => entry.emotion || []); // emotion is string[]
}

getNegEmotions(): string[] {
  let filteredData2 = this.mergedEntries.filter((f) => f.sentiment.includes('Negative'))
  if (!filteredData2 || filteredData2.length === 0) return [];

  // Flatten all emotion arrays into a single array
  return filteredData2
    .flatMap(entry => entry.emotion || []); // emotion is string[]
}

// Function to get all themes from mergedEntries - Pos and Neg filtered
getAllThemes(): string[] {
  let filteredData3 = this.mergedEntries
  if (!filteredData3 || filteredData3.length === 0) return [];

  // Flatten all themes arrays into a single array
  return filteredData3
    .flatMap(entry => entry.themes || [])   // themes is string[][]
    .flat();                               // flatten nested arrays
}

// Function to get all themes from mergedEntries - Pos and Neg filtered
getAllEmotions(): string[] {
  let filteredData4 = this.mergedEntries
  if (!filteredData4 || filteredData4.length === 0) return [];

  // Flatten all themes arrays into a single array
  return filteredData4
    .flatMap(entry => entry.emotion || [])   // themes is string[][]
    .flat();                               // flatten nested arrays
}

// Fetch top 3 keywords from themes
getTop3Themes(): { text: string; weight: number }[] {
  // Step 1: Split all phrases into words and flatten
  const words = this.getAllThemes()
    .flatMap(item => item.split(' '))
    .map(w => w.trim());

  // Step 2: Count occurrences
  const freqMap: Record<string, number> = {};
  words.forEach(word => {
    freqMap[word] = (freqMap[word] || 0) + 1;
  });

  // Step 3: Sort by frequency and pick top 3
  const top3 = Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([word, count]) => ({
      text: word,
      weight: count
    }));

  return top3;
}

// Fetch top 3 emotions by weight
getTop3Emotions(): { text: string; weight: number }[] {
  // Step 1: Split all phrases into words and flatten
  const words = this.getAllEmotions()
    .flatMap(item => item.split(' '))
    .map(w => w.trim());

  // Step 2: Count occurrences
  const freqMap: Record<string, number> = {};
  words.forEach(word => {
    freqMap[word] = (freqMap[word] || 0) + 1;
  });

  // Step 3: Sort by frequency and pick top 3
  const top3 = Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([word, count]) => ({
      text: word,
      weight: count
    }));

  return top3;
}
// ---------------------------------------------------------------------
getTop3PositiveEmotions(feedbacks: SentimentRecord[]): { text: string; weight: number }[] {
  // Step 1: Filter only positive feedbacks
  const positiveFeedbacks = feedbacks.filter(fb => fb.sentiment.includes('Positive'));

  // Step 2: Sort by the first sentimentScore in descending order and take top 3
  const top3Positive = positiveFeedbacks
    .sort((a, b) => (b.sentimentScore[0] || 0) - (a.sentimentScore[0] || 0))
    .slice(0, 3);

  // Step 3: Flatten all emotions from these top 3 feedbacks
  const emotions: string[] = top3Positive.flatMap(fb => fb.emotion);

  // Step 4: Count frequency of each emotion
  const freqMap: Record<string, number> = {};
  emotions.forEach(e => {
    freqMap[e] = (freqMap[e] || 0) + 1;
  });

  // Step 5: Sort by frequency and take top 3
  return Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([emotion, count]) => ({
      text: emotion,
      weight: count
    }));
  }

getTop3NegativeEmotions(feedbacks: SentimentRecord[]): { text: string; weight: number }[] {
  // Step 1: Filter only positive feedbacks
  const positiveFeedbacks = feedbacks.filter(fb => fb.sentiment.includes('Negative'));

  // Step 2: Sort by the first sentimentScore in descending order and take top 3
  const top3Positive = positiveFeedbacks
    .sort((a, b) => (a.sentimentScore[0] || 0) - (b.sentimentScore[0] || 0))
    .slice(0, 3);

  // Step 3: Flatten all emotions from these top 3 feedbacks
  const emotions: string[] = top3Positive.flatMap(fb => fb.emotion);

  // Step 4: Count frequency of each emotion
  const freqMap: Record<string, number> = {};
  emotions.forEach(e => {
    freqMap[e] = (freqMap[e] || 0) + 1;
  });

  // Step 5: Sort by frequency and take top 3
  return Object.entries(freqMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([emotion, count]) => ({
      text: emotion,
      weight: count
    }));
  }

// Extract sentiment scores for product A and product B
extractSentimentScoresForProducts(feedbacks: SentimentRecord[]): { productA: number[]; productB: number[] } {
  const productA: number[] = [];
  const productB: number[] = [];

  feedbacks.forEach(fb => {
    const text = fb.feedback.toLowerCase();

    // Assuming sentimentScore[0] exists
    const score = fb.sentimentScore[0] ?? 0;

    if (text.includes('Product A'.toLowerCase())) {
      productA.push(score);
    }

    if (text.includes('Product B'.toLowerCase())) {
      productB.push(score);
    }
  });

  return { productA, productB };
}
// ------------------------------------------------------------------------

  // CHART CONFIGURATION
  pieChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Positive', 'Neutral', 'Negative'],
    datasets: [
      {
        data: [0, 0, 0],
        backgroundColor: ['#4caf50', '#ffc107', '#f44336'],
        borderWidth: 2,
      },
    ],
  };
  doughnutChartType: ChartType = 'doughnut';

  // Prepare chart data
lineChartData = {
  labels: ['Jan','Feb','Mar'],
  datasets: [
    {
      data: [0,0,0],
      label: 'Product A Sentiment Score',
      fill: true,
      borderColor: '#42a5f5',
      tension: 0.4,
      backgroundColor: 'rgba(66, 165, 245, 0.1)'
    },{
      data: [0,0,0],
      label: 'Product A Sentiment Score',
      fill: true,
      borderColor: '#42a5f5',
      tension: 0.4,
      backgroundColor: 'rgba(66, 165, 245, 0.1)'
    }
    ],
};
lineChartType: ChartType = 'line';


  positiveChartData: ChartConfiguration<'bar'>['data'] = {
  // labels: this.getTop3PositiveEmotions(this.mergedEntries).map(e => e.text),     // X-axis labels
  labels: ['Satisfaction','Happiness', 'Ease'],
  datasets: [
    { 
      // data: this.getTop3PositiveEmotions(this.mergedEntries).map(e => e.weight), // Bar height
      data: [2,3,1],
      label: 'Positive Emotions',
      backgroundColor: '#49bb4dff',
    }
  ]
};

negativeChartData: ChartConfiguration<'bar'>['data'] = {
  // labels: this.getTop3NegativeEmotions(this.mergedEntries).map(e => e.text),     // X-axis labels
  labels: ['Dissatisfaction','Anger', 'Disappointed'],
  datasets: [
    {
      // data: this.getTop3NegativeEmotions(this.mergedEntries).map(e => e.weight), // Bar height
      data: [2,3,1],
      label: 'Negative Emotions',
      backgroundColor: '#f44336',
    }
  ]
};
barChartType: ChartType = 'bar';

areaChartData = {
  labels: ['FB1', 'FB2', 'FB3'],
  datasets: [
    {
      data: [0,0,0],
      label: 'Product A',
      borderColor: '#4caf50',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      fill: true,
    },
    {
      data:[0,0,0],
      label: 'Product B',
      borderColor: '#ffc107',
      backgroundColor: 'rgba(255, 193, 7, 0.1)',
      fill: true,
    },
  ],
};

  chartOptions: ChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, position: 'bottom' },
    },
    scales: {
      x: {},
      y: { beginAtZero: true },
    },
  };

  smallDonutOptions: ChartOptions = {
    plugins: { legend: { display: false } },
  };
  smallBarOptions: ChartOptions = {
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { display: false } },
    },
  };
  areaChartOptions: ChartOptions = {
    plugins: { legend: { position: 'bottom' } },
    scales: { y: { beginAtZero: true } },
  };

  ngOnInit() {
  this.loadDemoData();
}

loadDemoData() {
  // Subscribe to the BehaviorSubject from shared service
  this.analysisSubscription = this.sharedService.currentGeneratedTestCases.subscribe(
    (data) => {
      if (data && data.length > 0) {
        // If the data has the structure [{ sentiment: [...] }]
        this.mergedEntries = data;
        
        console.log("Merged Entries (JSON):", JSON.stringify(this.mergedEntries, null, 2));

        // Update aggregates / charts
        this.calculateAggregates();
      } else {
        // Fallback to empty array or hardcoded demo data if needed
        this.mergedEntries = [];
        this.calculateAggregates();
      }
    }
  );
}

  calculateAggregates() {
    const total = this.mergedEntries.length;
    // const positives = this.mergedEntries.filter((f) => f.sentiment.includes('Positive')).length;
    const positives = this.mergedEntries
  .filter(s => s?.sentiment.at(0) === 'Positive')
  .length;
  console.log(positives)
  const negatives = this.mergedEntries
  .filter(s => s?.sentiment.at(0) === 'Negative')
  .length;
  console.log(negatives)
  const neutrals = this.mergedEntries
  .filter(s => s?.sentiment.at(0) === 'Neutral')
  .length;
  console.log(neutrals)

    //const negatives = this.mergedEntries.filter((f) => f.sentiment.includes('Negative')).length;
    //const neutrals = this.mergedEntries.filter((f) => f.sentiment.includes('Neutral')).length;
    const avg =
       this.mergedEntries.reduce((acc, e) => acc + (e.sentimentScore.at(-1) || 0), 0) /

       (total || 1);

      (total || 1);
    this.aggregateStats = {
      totalFeedbacks: total,
      positiveCount: positives,
      negativeCount: negatives,
      neutralCount: neutrals,
      avgScore: avg,
      positivePct: (positives / total) * 100,
      negativePct: (negatives / total) * 100,
      neutralPct: (neutrals / total) * 100,
      // topThemes: ['Delivery Service', 'Communication', 'Pricing', 'Support'],
      topThemes: this.getAllThemes(),
      // topEmotions: ['Disappointment', 'Satisfaction', 'Calm'],
      topEmotions:  this.getTop3Emotions().map(e => e.text),
      // topKeywords: [
      //   { text: 'delivery', weight: 3 },
      //   { text: 'support', weight: 2 },
      //   { text: 'communication', weight: 1.8 },
      // ],
      topKeywords: this.getTop3Themes(),
      quickInsights: [
        'Majority of feedbacks are positive, showing improved customer satisfaction.',
        'Delivery issues remain a recurring concern in negative feedback.',
        'Customer support responsiveness drives positive sentiment.',
      ],
    };

    this.positiveChartData = {
      labels: this.getTop3PositiveEmotions(this.mergedEntries).map(e => e.text),
      datasets: [
        {
          data: this.getTop3PositiveEmotions(this.mergedEntries).map(e => e.weight),
          label: 'Positive Emotions',
          backgroundColor: '#4caf50',
        }
      ]
    };

    this.negativeChartData = {
      labels: this.getTop3NegativeEmotions(this.mergedEntries).map(e => e.text),
      datasets: [
        {
          data: this.getTop3NegativeEmotions(this.mergedEntries).map(e => e.weight),
          label: 'Negative Emotions',
          backgroundColor: '#f44336',
        }
      ]
    };

    this.pieChartData.datasets[0].data = [
      this.aggregateStats.positiveCount,
      this.aggregateStats.neutralCount,
      this.aggregateStats.negativeCount,
    ];

    this.lineChartData.labels = Array.from(
    { length: Math.max(
        this.extractSentimentScoresForProducts(this.mergedEntries).productA.length,
        this.extractSentimentScoresForProducts(this.mergedEntries).productB.length
      ) },
    (_, i) => `${i + 1}`);
    this.lineChartData.datasets = [
    {
      data: this.extractSentimentScoresForProducts(this.mergedEntries).productA,
      label: 'Product A Sentiment Score',
      fill: true,
      borderColor: '#42a5f5',
      tension: 0.4,
      backgroundColor: 'rgba(66, 165, 245, 0.1)',
    },
    {
      data: this.extractSentimentScoresForProducts(this.mergedEntries).productB,
      label: 'Product B Sentiment Score',
      fill: true,
      borderColor: '#ff6384',
      tension: 0.4,
      backgroundColor: 'rgba(255, 99, 132, 0.1)',
    },
  ];

  this.areaChartData = {
  labels: Array.from(
    { length: Math.max(
        this.extractSentimentScoresForProducts(this.mergedEntries).productA.length,
        this.extractSentimentScoresForProducts(this.mergedEntries).productB.length
      ) },
    (_, i) => `FB ${i + 1}`
  ),
  datasets: [
    {
      data: this.extractSentimentScoresForProducts(this.mergedEntries).productA,
      label: 'Product A',
      borderColor: '#4caf50',
      backgroundColor: 'rgba(76, 175, 80, 0.1)',
      fill: true,
    },
    {
      data:this.extractSentimentScoresForProducts(this.mergedEntries).productB,
      label: 'Product B',
      borderColor: '#ffc107',
      backgroundColor: 'rgba(255, 193, 7, 0.1)',
      fill: true,
    },
  ],
};
  }

  onFilter() {
    console.log('Filtering with', this.filters);
  }

  onExportCSV() {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Feedback ID,Sentiment,Emotion,Score,Themes,Reasoning,Business Insight']
        .concat(
          this.mergedEntries.map(
            (e) =>
              `${e.feedbackId},"${e.sentiment.join('; ')}","${e.emotion.join(
                '; '
              )}",${e.sentimentScore.join('; ')},"${e.themes
                .flat()
                .join('; ')}","${e.reasoning.join('; ')}","${e.businessInsight.join('; ')}"`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'sentiment_analysis.csv');
    document.body.appendChild(link);
    link.click();
  }

  refresh() {
    this.lastUpdated = new Date();
  }

  selectEntry(entry: SentimentRecord) {
    this.selectedEntry = entry;
  }

  clearSelection() {
    this.selectedEntry = null;
  }

  openThread(entry: SentimentRecord) {
    alert(`Opening source thread for ${entry.feedbackId}`);
  }

  createTicket(entry: SentimentRecord) {
    alert(`Creating support ticket for ${entry.feedbackId}`);
  }

  exportReport() {
    alert('Exporting comprehensive report...');
  }

  openDeepDive() {
    alert('Launching detailed insights view...');
  }
}
