
"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Trash2,
  Plus,
  Wand2,
  Loader2,
  ShoppingCart,
  BadgeCent,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { suggestGroceryItems } from "@/ai/flows/grocery-suggester";

type GroceryItem = {
  id: string;
  name: string;
  price: number;
};

export default function GroceryListPage() {
  const [items, setItems] = useState<GroceryItem[]>([]);
  const [newItemName, setNewItemName] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [suggestionTopic, setSuggestionTopic] = useState("");
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const totalCost = useMemo(() => {
    return items.reduce((total, item) => total + item.price, 0);
  }, [items]);

  const handleAddItem = () => {
    const price = parseFloat(newItemPrice);
    if (newItemName.trim() && !isNaN(price) && price >= 0) {
      const newItem: GroceryItem = {
        id: crypto.randomUUID(),
        name: newItemName.trim(),
        price: price,
      };
      setItems((prev) => [...prev, newItem]);
      setNewItemName("");
      setNewItemPrice("");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Item",
        description: "Please enter a valid name and price.",
      });
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleGetSuggestions = async () => {
    if (!suggestionTopic.trim()) {
      toast({
        variant: "destructive",
        title: "Topic Required",
        description: "Please enter a topic for suggestions (e.g., 'Taco Night').",
      });
      return;
    }
    setIsSuggesting(true);
    try {
      const result = await suggestGroceryItems({
        topic: suggestionTopic,
        existingItems: items.map(item => item.name),
      });

      const suggestedItems = result.suggestions.map(
        (name) =>
          ({ id: crypto.randomUUID(), name, price: 0 } as GroceryItem)
      );
      
      setItems(prev => [...prev, ...suggestedItems]);

      toast({
        title: "Suggestions Added!",
        description: `Added ${suggestedItems.length} items for ${suggestionTopic}.`,
      });

    } catch (error) {
      console.error("Failed to get suggestions:", error);
      toast({
        variant: "destructive",
        title: "Suggestion Failed",
        description: "Could not get AI suggestions. Please try again.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShoppingCart className="w-6 h-6" /> My Grocery List
          </CardTitle>
          <CardDescription>
            Add items and prices to plan your shopping trip.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 mb-4">
            <Input
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              placeholder="Item name (e.g., Milk)"
            />
            <Input
              type="number"
              value={newItemPrice}
              onChange={(e) => setNewItemPrice(e.target.value)}
              placeholder="Price"
              className="w-24"
              onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
            />
            <Button onClick={handleAddItem} size="icon" aria-label="Add item">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-3 bg-muted rounded-md"
                >
                  <p className="font-medium">{item.name}</p>
                  <div className="flex items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                      ${item.price.toFixed(2)}
                    </p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteItem(item.id)}
                      aria-label="Delete item"
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                Your grocery list is empty. Add some items!
              </p>
            )}
          </div>
          {items.length > 0 && (
            <div className="mt-6 pt-4 border-t flex justify-between items-center">
                <h3 className="text-lg font-semibold">Total Cost:</h3>
                <p className="text-2xl font-bold text-primary">${totalCost.toFixed(2)}</p>
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-6 h-6" /> AI Suggestions
          </CardTitle>
          <CardDescription>
            Get AI-powered suggestions for your list.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            value={suggestionTopic}
            onChange={(e) => setSuggestionTopic(e.target.value)}
            placeholder="e.g., 'Weekly shopping'"
            disabled={isSuggesting}
          />
          <Button
            onClick={handleGetSuggestions}
            className="w-full"
            disabled={isSuggesting}
          >
            {isSuggesting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Getting Ideas...
              </>
            ) : (
              "Suggest Items"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
