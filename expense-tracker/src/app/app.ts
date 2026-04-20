import { Component } from '@angular/core';
import { Dashboard } from './dashboard/dashboard';
import { ExpenseForm } from './expense-form/expense-form';
import { ExpenseHistory } from './expense-history/expense-history';

@Component({
  selector: 'app-root',
  standalone: true, // Make sure this is here
  imports: [
    Dashboard, 
    ExpenseForm, 
    ExpenseHistory
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activeTab = 'dashboard';
  title = 'expense-tracker';
}
