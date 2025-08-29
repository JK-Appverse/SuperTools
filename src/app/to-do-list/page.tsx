
"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ListTodo, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

type ToDoItem = {
  id: string;
  text: string;
  completed: boolean;
};

const getInitialTodos = (): ToDoItem[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch (error) {
    console.error("Failed to load todos from localStorage", error);
    return [];
  }
};

export default function ToDoListPage() {
  const [todos, setTodos] = useState<ToDoItem[]>(getInitialTodos);
  const [newTodoText, setNewTodoText] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("todos", JSON.stringify(todos));
    } catch (error)      {
      console.error("Failed to save todos to localStorage", error);
    }
  }, [todos]);

  const handleAddTodo = () => {
    if (newTodoText.trim()) {
      const newTodo: ToDoItem = {
        id: crypto.randomUUID(),
        text: newTodoText.trim(),
        completed: false,
      };
      setTodos((prev) => [newTodo, ...prev]);
      setNewTodoText("");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid To-Do",
        description: "Please enter some text for your task.",
      });
    }
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    toast({
        title: "To-Do Removed",
    });
  };
  
  const handleToggleComplete = (id: string) => {
    setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  }

  const completedCount = todos.filter(t => t.completed).length;
  const pendingCount = todos.length - completedCount;

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ListTodo className="w-6 h-6" /> To-Do List
        </CardTitle>
        <CardDescription>
          Organize your tasks and stay productive. Your list is saved in your browser.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2 mb-6">
          <Input
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Add a new task..."
            onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          />
          <Button onClick={handleAddTodo} className="w-auto">
            <Plus className="mr-2 h-4 w-4" /> Add
          </Button>
        </div>
        <div className="flex justify-end gap-4 text-sm mb-4">
            <p>Pending: <span className="font-bold">{pendingCount}</span></p>
            <p>Completed: <span className="font-bold">{completedCount}</span></p>
        </div>
        <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <div
                key={todo.id}
                className="flex items-center justify-between p-3 bg-muted rounded-md group"
              >
                <div className="flex items-center gap-3">
                    <Checkbox 
                        id={`todo-${todo.id}`}
                        checked={todo.completed} 
                        onCheckedChange={() => handleToggleComplete(todo.id)}
                    />
                    <Label 
                      htmlFor={`todo-${todo.id}`}
                      className={cn(
                        "font-medium cursor-pointer",
                         todo.completed && "line-through text-muted-foreground"
                      )}
                    >
                        {todo.text}
                    </Label>
                </div>
                <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleDeleteTodo(todo.id)} 
                    aria-label="Delete todo"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground text-center py-8">
              Your to-do list is empty. Add a task to get started!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

    