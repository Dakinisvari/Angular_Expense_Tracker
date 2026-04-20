import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExpenseService } from '../expense';

@Component({
  selector: 'app-expense-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './expense-form.html',
  styleUrl: './expense-form.css'
})
export class ExpenseForm {
  expenseService = inject(ExpenseService);
  amt: number | null = null; // Use null for a cleaner placeholder
  desc = '';

  save() {
    if (this.amt && this.amt > 0 && this.desc.trim()) {
      this.expenseService.addExpense(this.amt, this.desc);
      this.amt = null; 
      this.desc = '';
    }
  }
}
