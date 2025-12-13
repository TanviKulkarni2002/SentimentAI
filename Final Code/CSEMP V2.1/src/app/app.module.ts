import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { NgChartsModule } from 'ng2-charts';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { SentimentDashboardComponent } from './sentiment-dashboard/sentiment-dashboard.component';
import { DataInputComponent } from './data-input/data-input.component';

//Import DocInputComponent
//import { DocUploadComponent } from './data-input/data-input.component';

@NgModule({
  declarations: [
    AppComponent,
    SentimentDashboardComponent,
    DataInputComponent,
    //DocUploadComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgChartsModule,
    FormsModule,

    //HttpClientModule
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }