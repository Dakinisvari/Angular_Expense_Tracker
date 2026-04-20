import { Injectable, signal, computed, effect, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ExpenseService {
  private platformId = inject(PLATFORM_ID);
  budget = signal(5000);
  expenses = signal<{amt: number, desc: string}[]>([]);

  constructor() {
    // Only access localStorage if we are in the browser
    if (isPlatformBrowser(this.platformId)) {
      const saved = localStorage.getItem('my_expenses');
      if (saved) {
        this.expenses.set(JSON.parse(saved));
      }

      // Save to localStorage whenever expenses change
      effect(() => {
        localStorage.setItem('my_expenses', JSON.stringify(this.expenses()));
      });
    }
  }

  totalSpent = computed(() => this.expenses().reduce((acc, exp) => acc + exp.amt, 0));
  isOverBudget = computed(() => this.totalSpent() > this.budget());

  addExpense(amt: number, desc: string) {
    this.expenses.update(prev => [...prev, { amt, desc }]);
  }

  deleteExpense(index: number) {
    this.expenses.update(prev => prev.filter((_, i) => i !== index));
  }

  resetAll() {
    if (confirm("Clear all?")) this.expenses.set([]);
  }
}
