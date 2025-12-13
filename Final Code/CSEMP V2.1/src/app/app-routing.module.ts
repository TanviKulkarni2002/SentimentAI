import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SentimentDashboardComponent } from './sentiment-dashboard/sentiment-dashboard.component';
import { DataInputComponent } from './data-input/data-input.component';

const routes: Routes = [
  { path: 'sentiment-dashboard', component: SentimentDashboardComponent },
  { path: 'data-input', component: DataInputComponent },

  { path: '', redirectTo: '/data-input', pathMatch: 'full' },

  { path: '**', redirectTo: '/data-input' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
