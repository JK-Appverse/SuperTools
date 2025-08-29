
"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Trash2, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

type Expense = {
  id: string;
  name: string;
  amount: number;
  date: string;
};

const getInitialExpenses = (): Expense[] => {
  if (typeof window === 'undefined') return [];
  try {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  } catch (error) {
    console.error("Failed to load expenses from localStorage", error);
    return [];
  }
};

export default function ExpenseTrackerPage() {
  const [expenses, setExpenses] = useState<Expense[]>(getInitialExpenses);
  const [expenseName, setExpenseName] = useState("");
  const [expenseAmount, setExpenseAmount] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("expenses", JSON.stringify(expenses));
    } catch (error) {
      console.error("Failed to save expenses to localStorage", error);
    }
  }, [expenses]);

  const totalExpense = useMemo(() => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
  }, [expenses]);

  const handleAddExpense = () => {
    const amount = parseFloat(expenseAmount);
    if (expenseName.trim() && !isNaN(amount) && amount > 0) {
      const newExpense: Expense = {
        id: crypto.randomUUID(),
        name: expenseName.trim(),
        amount: amount,
        date: new Date().toISOString(),
      };
      setExpenses((prev) => [newExpense, ...prev]);
      setExpenseName("");
      setExpenseAmount("");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Expense",
        description: "Please enter a valid name and a positive amount.",
      });
    }
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id));
    toast({
      title: "Expense Deleted",
      description: "The expense has been removed.",
    });
  };
  
  const sortedExpenses = useMemo(() => {
    return [...expenses].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [expenses]);


  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-6 h-6" /> Expense Tracker
        </CardTitle>
        <CardDescription>
          Keep a log of your daily expenses. Your data is saved in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2 mb-6">
          <Input
            value={expenseName}
            onChange={(e) => setExpenseName(e.target.value)}
            placeholder="Expense (e.g., Coffee)"
          />
          <Input
            type="number"
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
            placeholder="Amount"
            className="w-full sm:w-32"
            onKeyDown={(e) => e.key === "Enter" && handleAddExpense()}
          />
          <Button onClick={handleAddExpense} className="w-full sm:w-auto">
            <Plus className="mr-2 h-4 w-4" /> Add Expense
          </Button>
        </div>

        <h3 className="text-lg font-semibold mb-4">Recent Expenses</h3>
        <div className="space-y-3 max-h-[50vh] overflow-y-auto pr-2">
          {sortedExpenses.length > 0 ? (
            sortedExpenses.map((expense) => (
              <div
                key={expense.id}
                className="flex items-center justify-between p-3 bg-muted rounded-md"
              >
                <div>
                    <p className="font-medium">{expense.name}</p>
                    <p className="text-xs text-muted-foreground">{format(new Date(expense.date), "PP p")}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-semibold text-red-500">${expense.amount.toFixed(2)}</p>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteExpense(expense.id)}
                    aria-label="Delete expense"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              You have no recorded expenses.
            </p>
          )}
        </div>
      </CardContent>
      {expenses.length > 0 && (
        <CardFooter>
            <div className="w-full pt-4 border-t flex justify-between items-center">
                <h3 className="text-lg font-bold">Total Expense:</h3>
                <p className="text-2xl font-bold text-primary">${totalExpense.toFixed(2)}</p>
            </div>
        </CardFooter>
      )}
    </Card>
  );
}
