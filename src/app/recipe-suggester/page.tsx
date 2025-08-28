
"use client";

import { useState } from "react";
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
import {
  Trash2,
  Plus,
  ChefHat,
  Loader2,
  UtensilsCrossed,
  Search,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  suggestRecipes,
  Recipe,
} from "@/ai/flows/recipe-suggester";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";


export default function RecipeSuggesterPage() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [newIngredient, setNewIngredient] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [language, setLanguage] = useState("English");
  const [suggestedRecipes, setSuggestedRecipes] = useState<Recipe[]>([]);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { toast } = useToast();

  const handleAddIngredient = () => {
    if (newIngredient.trim()) {
      setIngredients((prev) => [...prev, newIngredient.trim()]);
      setNewIngredient("");
    }
  };

  const handleDeleteIngredient = (ingredient: string) => {
    setIngredients((prev) => prev.filter((i) => i !== ingredient));
  };

  const handleGetRecipes = async () => {
    if (ingredients.length < 1 && !searchQuery) {
      toast({
        variant: "destructive",
        title: "Input Needed",
        description: "Please add ingredients or enter a recipe name to search.",
      });
      return;
    }
    setIsSuggesting(true);
    setSuggestedRecipes([]);
    try {
      const result = await suggestRecipes({ ingredients, query: searchQuery, language });
      
      if (result.recipes.length === 0) {
        toast({
          title: "No Recipes Found",
          description: "Our AI Chef couldn't find any recipes. Try different ingredients or search terms.",
        });
      } else {
        setSuggestedRecipes(result.recipes);
        toast({
          title: "Recipes Ready!",
          description: `Your delicious suggestions are here.`,
        });
      }
    } catch (error) {
      console.error("Failed to get recipe suggestions:", error);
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
    <div className="space-y-8">
      <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Search className="w-6 h-6"/> Search for a Recipe
            </CardTitle>
            <CardDescription>
                Or, add ingredients below to get suggestions. Select your preferred language.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g., 'Shahi Paneer' or 'easy chicken curry'"
                  onKeyDown={(e) => e.key === "Enter" && handleGetRecipes()}
                />
                <Select onValueChange={setLanguage} defaultValue={language}>
                    <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Hindi">Hindi</SelectItem>
                    </SelectContent>
                </Select>
                <Button onClick={handleGetRecipes} disabled={isSuggesting} className="w-full sm:w-auto">
                  {isSuggesting ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    "Search"
                  )}
                </Button>
            </div>
            <Alert>
              <Terminal className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                This tool is powered by AI and is still experimental. Please double-check the recipes, as they may not be perfect.
              </AlertDescription>
            </Alert>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChefHat className="w-6 h-6" /> Your Ingredients
            </CardTitle>
            <CardDescription>
              Add what you have and click "Find Recipes".
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 mb-4">
              <Input
                value={newIngredient}
                onChange={(e) => setNewIngredient(e.target.value)}
                placeholder="e.g., Paneer, Onion..."
                onKeyDown={(e) => e.key === "Enter" && handleAddIngredient()}
              />
              <Button onClick={handleAddIngredient} size="icon" aria-label="Add ingredient">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="space-y-2">
              {ingredients.length > 0 ? (
                ingredients.map((ing, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2 bg-muted rounded-md"
                  >
                    <p className="text-sm font-medium">{ing}</p>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteIngredient(ing)}
                      aria-label={`Delete ${ing}`}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  Your ingredient list is empty.
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleGetRecipes}
              className="w-full"
              disabled={isSuggesting}
            >
              {isSuggesting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Finding Recipes...
                </>
              ) : (
                "Find Recipes From Ingredients"
              )}
            </Button>
          </CardFooter>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          {isSuggesting && (
            <Card className="flex flex-col items-center justify-center p-12">
              <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Our AI Chef is cooking up ideas...</p>
            </Card>
          )}

          {!isSuggesting && suggestedRecipes.length === 0 && (
            <Card className="flex flex-col items-center justify-center p-12 text-center">
              <UtensilsCrossed className="w-12 h-12 text-muted-foreground mb-4" />
              <CardTitle>Ready for delicious ideas?</CardTitle>
              <CardDescription>Your recipe suggestions will appear here.</CardDescription>
            </Card>
          )}

          {suggestedRecipes.map((recipe, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{recipe.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Ingredients:</h3>
                  <div className="flex flex-wrap gap-2">
                    {recipe.ingredients.map((ing) => (
                      <Badge key={ing} variant="secondary">
                        {ing}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">Instructions:</h3>
                  <div className="prose prose-sm text-foreground max-w-none whitespace-pre-wrap">
                    {recipe.instructions}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
