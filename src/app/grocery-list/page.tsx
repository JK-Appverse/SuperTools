
"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Trash2,
  Plus,
  Wand2,
  Loader2,
  ShoppingCart,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { suggestGroceryItems } from "@/ai/flows/grocery-suggester";
import { cn } from "@/lib/utils";

type GroceryItem = {
  id: string;
  name: string;
  checked: boolean;
  price?: number;
};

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
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [itemToPrice, setItemToPrice] = useState<GroceryItem | null>(null);
  const [currentPrice, setCurrentPrice] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem("groceryList", JSON.stringify(items));
    } catch (error)      {
      console.error("Failed to save grocery items to localStorage", error);
    }
  }, [items]);

  const totalCost = useMemo(() => {
    return items.reduce((total, item) => total + (item.price || 0), 0);
  }, [items]);

  const handleAddItem = () => {
    if (newItemName.trim()) {
      const newItem: GroceryItem = {
        id: crypto.randomUUID(),
        name: newItemName.trim(),
        checked: false,
      };
      setItems((prev) => [...prev, newItem]);
      setNewItemName("");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid Item",
        description: "Please enter a valid name.",
      });
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast({
        title: "Item Removed",
        description: "The item has been removed from your list."
    })
  };
  
  const handleCheckChange = (itemId: string, isChecked: boolean) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    if (isChecked) {
        // Open the price dialog
        setItemToPrice(item);
    } else {
        // Un-check the item and remove its price
        setItems(items.map(i => i.id === itemId ? { ...i, checked: false, price: undefined } : i));
    }
  }
  
  const closePriceDialog = () => {
    setItemToPrice(null);
    setCurrentPrice('');
  }

  const handleSavePrice = () => {
    if (!itemToPrice) return;
    
    const price = parseFloat(currentPrice);
    if (isNaN(price) || price < 0) {
        toast({ variant: "destructive", title: "Invalid Price", description: "Please enter a valid price."});
        return;
    }
    
    setItems(items.map(i => i.id === itemToPrice.id ? { ...i, checked: true, price: price } : i));
    
    toast({
        title: "Price Saved!",
        description: `Price for ${itemToPrice.name} has been saved.`,
    });
    
    closePriceDialog();
  }
  
  const handleCancelPrice = () => {
    if (!itemToPrice) return;
    // Mark as checked, but don't set a price.
    setItems(items.map(i => i.id === itemToPrice.id ? { ...i, checked: true, price: undefined } : i));
    closePriceDialog();
  }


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
      checked: false,
    };
    setItems(prev => [...prev, newItem]);
    setSuggestions(prev => prev.filter(s => s !== name));
  }

  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="w-6 h-6" /> My Grocery List
            </CardTitle>
            <CardDescription>
              Add items, check them off, and track your total cost.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder="Item name (e.g., Milk)"
                onKeyDown={(e) => e.key === "Enter" && handleAddItem()}
              />
              <Button onClick={handleAddItem} className="w-auto" aria-label="Add item">
                <Plus className="mr-2 h-4 w-4" />
                <span>Add Item</span>
              </Button>
            </div>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
              {items.length > 0 ? (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2 bg-muted rounded-md"
                  >
                    <div className="flex items-center gap-3">
                        <Checkbox 
                            id={`item-${item.id}`}
                            checked={item.checked} 
                            onCheckedChange={(checked) => handleCheckChange(item.id, !!checked)}
                        />
                        <Label 
                          htmlFor={`item-${item.id}`}
                          className={cn(
                            "font-medium cursor-pointer",
                             item.checked && "line-through text-muted-foreground"
                          )}
                        >
                            {item.name}
                        </Label>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.price !== undefined && (
                        <p className="text-sm text-foreground font-semibold w-16 text-right">
                            ${item.price.toFixed(2)}
                        </p>
                      )}
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteItem(item.id)} aria-label="Delete item">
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

    <AlertDialog open={!!itemToPrice} onOpenChange={(open) => !open && closePriceDialog()}>
        <AlertDialogContent>
            <AlertDialogHeader>
                <AlertDialogTitle>Enter Price for "{itemToPrice?.name}"</AlertDialogTitle>
                <AlertDialogDescription>
                    You've checked this item. Enter its price to add it to the total cost.
                </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="py-2">
                <Input 
                    type="number"
                    value={currentPrice}
                    onChange={(e) => setCurrentPrice(e.target.value)}
                    placeholder="Enter price..."
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && handleSavePrice()}
                />
            </div>
            <AlertDialogFooter>
                <AlertDialogCancel onClick={handleCancelPrice}>No, Thanks</AlertDialogCancel>
                <AlertDialogAction onClick={handleSavePrice}>Save Price</AlertDialogAction>
            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
    </>
  );
}

