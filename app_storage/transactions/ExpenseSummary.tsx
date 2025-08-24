import { transaction } from "@/types/app";

export const CalculateExpenseSummary = (list: transaction[]) => {
  let total = 0;
  let income = 0;
  let expense = 0;

  list.forEach((transaction) => {
    if (transaction.type == "Expense") {
      expense = expense + transaction.amount;
    } else {
      income = income + transaction.amount;
    }
  });

  total = income - expense;

  return { total, expense, income };
};
