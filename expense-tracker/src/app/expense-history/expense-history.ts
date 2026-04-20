import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExpenseService } from '../expense';

@Component({
  selector: 'app-expense-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-history.html',
  styleUrl: './expense-history.css'
})
export class ExpenseHistory {
  expenseService = inject(ExpenseService);
}
