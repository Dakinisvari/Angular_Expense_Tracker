import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../expense';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css' 
})
export class Dashboard{
  expenseService = inject(ExpenseService);

  getPercent() {
    const p = (this.expenseService.totalSpent() / this.expenseService.budget()) * 100;
    return Math.min(p, 100);
  }
}

