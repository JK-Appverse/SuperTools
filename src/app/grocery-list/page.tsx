
"use client";

import { useState, useMemo, useEffect } from "react";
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
  Pencil,
  Check,
  X,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { suggestGroceryItems } from "@/ai/flows/grocery-suggester";
import { cn } from "@/lib/utils";

type GroceryItem = {
  id: string;
  name: string;
  price: number;
};

type EditingItem = GroceryItem | null;

const getInitialItems = (): GroceryItem[] => {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const savedItems = localStorage.getItem("groceryList");
    return savedItems ? JSON.parse(savedItems) : [];
  } catch (error) {
    console.error("Failed to load grocery items from localStorage", error);
    return [];
  }
};

export default function GroceryListPage() {
  const [items, setItems] = useState<GroceryItem[]>(getInitialItems);
  const [newItemName, setNewItemName] = useState("");
  const [newItemPrice, setNewItemPrice] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [editingItem, setEditingItem] = useState<EditingItem>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("groceryList", JSON.stringify(items));
    } catch (error)      {
      console.error("Failed to save grocery items to localStorage", error);
    }
  }, [items]);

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
  
  const handleEditItem = (item: GroceryItem) => {
    setEditingItem({ ...item });
  };

  const handleUpdateItem = () => {
    if (!editingItem) return;
    
    const price = typeof editingItem.price === 'string' ? parseFloat(editingItem.price) : editingItem.price;

    if (editingItem.name.trim() && !isNaN(price) && price >= 0) {
      setItems(items.map(item => item.id === editingItem.id ? { ...editingItem, price } : item));
      setEditingItem(null);
      toast({
        title: "Item Updated",
        description: "Your grocery item has been updated.",
      });
    } else {
       toast({
        variant: "destructive",
        title: "Invalid Update",
        description: "Please enter a valid name and price.",
      });
    }
  };

  const handleGetSuggestions = async () => {
    setIsSuggesting(true);
    setSuggestions([]);
    try {
      const result = await suggestGroceryItems({
        existingItems: items.map((item) => item.name),
      });

      setSuggestions(result.suggestions);

      toast({
        title: "Suggestions Ready!",
        description: `Here are some ideas based on your list.`,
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
  
  const handleAddSuggestionToList = (name: string) => {
    const newItem: GroceryItem = {
      id: crypto.randomUUID(),
      name: name,
      price: 0,
    };
    setItems(prev => [...prev, newItem]);
    setSuggestions(prev => prev.filter(s => s !== name));
    toast({
        title: "Item Added!",
        description: `${name} has been added to your list. You can edit its price.`,
    });
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="w-6 h-6" /> My Grocery List
            </CardTitle>
            <CardDescription>
              Add, edit, and manage your shopping items. Your list is saved automatically.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-2 mb-4">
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
                className="w-full sm:w-24"
                onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
              />
              <Button onClick={handleAddItem} className="w-full sm:w-auto" aria-label="Add item">
                <Plus className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Add Item</span>
              </Button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {items.length > 0 ? (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-muted rounded-md"
                  >
                    {editingItem && editingItem.id === item.id ? (
                      <>
                        <Input
                           value={editingItem.name}
                           onChange={(e) => setEditingItem({...editingItem, name: e.target.value})}
                           className="h-8 flex-grow"
                        />
                        <Input
                           type="number"
                           value={editingItem.price}
                           onChange={(e) => setEditingItem({...editingItem, price: parseFloat(e.target.value) || 0})}
                           className="h-8 w-20 mx-2"
                        />
                        <Button onClick={handleUpdateItem} size="icon" className="h-8 w-8 mr-1">
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button onClick={() => setEditingItem(null)} variant="ghost" size="icon" className="h-8 w-8">
                          <X className="h-4 w-4" />
                        </Button>
                      </>
                    ) : (
                      <>
                        <p className="font-medium">{item.name}</p>
                        <div className="flex items-center gap-2 sm:gap-4">
                          <p className="text-sm text-foreground font-semibold w-16 text-right">
                            ${item.price.toFixed(2)}
                          </p>
                          <Button variant="ghost" size="icon" onClick={() => handleEditItem(item)} aria-label="Edit item">
                              <Pencil className="h-4 w-4 text-blue-500"/>
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleDeleteItem(item.id)} aria-label="Delete item">
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </>
                    )}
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
                <p className="text-2xl font-bold text-primary">
                  ${totalCost.toFixed(2)}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wand2 className="w-6 h-6" /> AI Suggestions
          </CardTitle>
          <CardDescription>
            Get smart ideas based on your current list.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleGetSuggestions}
            className="w-full"
            disabled={isSuggesting || items.length === 0}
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
          
          {suggestions.length > 0 && (
            <div className="pt-4 border-t">
              <h4 className="font-semibold mb-2">Tap to add:</h4>
              <div className="flex flex-wrap gap-2">
                {suggestions.map(suggestion => (
                  <Button 
                    key={suggestion} 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleAddSuggestionToList(suggestion)}
                    className="bg-accent/50 hover:bg-accent"
                   >
                     <Plus className="mr-2 h-4 w-4"/>
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}

        </CardContent>
      </Card>
    </div>
  );
}

    