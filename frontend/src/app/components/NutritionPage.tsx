import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Progress } from '@/app/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/app/components/ui/dialog';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Apple, Coffee, Utensils, Moon, Plus, Minus, Check } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { toast } from 'sonner';

interface Food {
  id: string;
  name: string;
  quantity: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  eaten: boolean;
}

interface Meal {
  id: string;
  name: string;
  time: string;
  icon: any;
  foods: Food[];
}

const initialMeals: Meal[] = [
  {
    id: '1',
    name: 'Café da Manhã',
    time: '07:00',
    icon: Coffee,
    foods: [
      { id: '1', name: 'Ovos Mexidos', quantity: '3 unidades', calories: 210, protein: 18, carbs: 2, fat: 15, eaten: true },
      { id: '2', name: 'Pão Integral', quantity: '2 fatias', calories: 140, protein: 6, carbs: 24, fat: 2, eaten: true },
      { id: '3', name: 'Banana', quantity: '1 unidade', calories: 105, protein: 1, carbs: 27, fat: 0, eaten: true },
      { id: '4', name: 'Café com Leite', quantity: '200ml', calories: 80, protein: 4, carbs: 6, fat: 4, eaten: true },
    ]
  },
  {
    id: '2',
    name: 'Lanche da Manhã',
    time: '10:00',
    icon: Apple,
    foods: [
      { id: '5', name: 'Whey Protein', quantity: '30g', calories: 120, protein: 24, carbs: 3, fat: 1, eaten: true },
      { id: '6', name: 'Castanhas', quantity: '30g', calories: 180, protein: 6, carbs: 6, fat: 16, eaten: false },
    ]
  },
  {
    id: '3',
    name: 'Almoço',
    time: '13:00',
    icon: Utensils,
    foods: [
      { id: '7', name: 'Arroz Integral', quantity: '150g', calories: 180, protein: 4, carbs: 38, fat: 2, eaten: false },
      { id: '8', name: 'Feijão', quantity: '100g', calories: 130, protein: 8, carbs: 22, fat: 1, eaten: false },
      { id: '9', name: 'Frango Grelhado', quantity: '200g', calories: 330, protein: 62, carbs: 0, fat: 8, eaten: false },
      { id: '10', name: 'Salada Verde', quantity: '1 prato', calories: 50, protein: 2, carbs: 8, fat: 1, eaten: false },
      { id: '11', name: 'Azeite', quantity: '1 colher', calories: 120, protein: 0, carbs: 0, fat: 14, eaten: false },
    ]
  },
  {
    id: '4',
    name: 'Lanche da Tarde',
    time: '16:00',
    icon: Apple,
    foods: [
      { id: '12', name: 'Iogurte Grego', quantity: '170g', calories: 130, protein: 15, carbs: 9, fat: 4, eaten: false },
      { id: '13', name: 'Granola', quantity: '30g', calories: 140, protein: 4, carbs: 24, fat: 4, eaten: false },
    ]
  },
  {
    id: '5',
    name: 'Jantar',
    time: '19:00',
    icon: Moon,
    foods: [
      { id: '14', name: 'Batata Doce', quantity: '200g', calories: 180, protein: 2, carbs: 42, fat: 0, eaten: false },
      { id: '15', name: 'Peixe Grelhado', quantity: '200g', calories: 220, protein: 46, carbs: 0, fat: 4, eaten: false },
      { id: '16', name: 'Brócolis Cozido', quantity: '150g', calories: 50, protein: 4, carbs: 10, fat: 1, eaten: false },
    ]
  },
  {
    id: '6',
    name: 'Ceia',
    time: '22:00',
    icon: Moon,
    foods: [
      { id: '17', name: 'Caseína', quantity: '30g', calories: 110, protein: 24, carbs: 3, fat: 1, eaten: false },
    ]
  },
];

export function NutritionPage() {
  const [meals, setMeals] = useState<Meal[]>(initialMeals);
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Calcular totais
  const totalCalories = meals.reduce((acc, meal) => 
    acc + meal.foods.reduce((sum, food) => sum + (food.eaten ? food.calories : 0), 0), 0
  );
  const totalProtein = meals.reduce((acc, meal) => 
    acc + meal.foods.reduce((sum, food) => sum + (food.eaten ? food.protein : 0), 0), 0
  );
  const totalCarbs = meals.reduce((acc, meal) => 
    acc + meal.foods.reduce((sum, food) => sum + (food.eaten ? food.carbs : 0), 0), 0
  );
  const totalFat = meals.reduce((acc, meal) => 
    acc + meal.foods.reduce((sum, food) => sum + (food.eaten ? food.fat : 0), 0), 0
  );

  const targetCalories = 2200;
  const targetProtein = 180;
  const targetCarbs = 220;
  const targetFat = 60;

  const toggleFoodEaten = (mealId: string, foodId: string) => {
    setMeals(prev => prev.map(meal => {
      if (meal.id === mealId) {
        return {
          ...meal,
          foods: meal.foods.map(food =>
            food.id === foodId ? { ...food, eaten: !food.eaten } : food
          )
        };
      }
      return meal;
    }));

    if (selectedMeal?.id === mealId) {
      setSelectedMeal(prev => {
        if (!prev) return null;
        return {
          ...prev,
          foods: prev.foods.map(food =>
            food.id === foodId ? { ...food, eaten: !food.eaten } : food
          )
        };
      });
    }
  };

  const openMealDialog = (meal: Meal) => {
    setSelectedMeal(meal);
    setIsDialogOpen(true);
  };

  const macroData = [
    { name: 'Proteínas', value: totalProtein * 4, color: '#3b82f6', gram: totalProtein },
    { name: 'Carboidratos', value: totalCarbs * 4, color: '#10b981', gram: totalCarbs },
    { name: 'Gorduras', value: totalFat * 9, color: '#f59e0b', gram: totalFat },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Gestão de Dieta</h1>
        <p className="text-gray-600 mt-1">Acompanhe sua alimentação e macronutrientes</p>
      </div>

      {/* Daily Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Resumo Diário</CardTitle>
            <CardDescription>Meta de calorias e macronutrientes</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Calorias */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Calorias</span>
                <span className="text-sm text-gray-600">
                  <span className="font-bold text-lg text-gray-900">{totalCalories}</span> / {targetCalories} kcal
                </span>
              </div>
              <Progress value={(totalCalories / targetCalories) * 100} className="h-3" />
            </div>

            {/* Macros Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-blue-500" />
                  <span className="text-sm font-medium">Proteínas</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-blue-600">{totalProtein}g</p>
                  <p className="text-xs text-gray-600">Meta: {targetProtein}g</p>
                </div>
                <Progress value={(totalProtein / targetProtein) * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-green-500" />
                  <span className="text-sm font-medium">Carboidratos</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-green-600">{totalCarbs}g</p>
                  <p className="text-xs text-gray-600">Meta: {targetCarbs}g</p>
                </div>
                <Progress value={(totalCarbs / targetCarbs) * 100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-orange-500" />
                  <span className="text-sm font-medium">Gorduras</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-orange-600">{totalFat}g</p>
                  <p className="text-xs text-gray-600">Meta: {targetFat}g</p>
                </div>
                <Progress value={(totalFat / targetFat) * 100} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Macro Distribution Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Macros</CardTitle>
            <CardDescription>Calorias por macronutriente</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={macroData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, gram }) => `${name}: ${gram}g`}
                >
                  {macroData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => `${value} kcal`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Meal Plan */}
      <Card>
        <CardHeader>
          <CardTitle>Plano Alimentar do Dia</CardTitle>
          <CardDescription>Clique em uma refeição para ver detalhes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {meals.map((meal) => {
              const Icon = meal.icon;
              const mealCalories = meal.foods.reduce((sum, food) => sum + food.calories, 0);
              const eatenCalories = meal.foods.reduce((sum, food) => sum + (food.eaten ? food.calories : 0), 0);
              const eatenCount = meal.foods.filter(f => f.eaten).length;
              
              return (
                <Card 
                  key={meal.id}
                  className="cursor-pointer hover:shadow-md transition-all hover:border-indigo-400"
                  onClick={() => openMealDialog(meal)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="bg-indigo-100 p-3 rounded-full">
                          <Icon className="size-6 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{meal.name}</h3>
                          <p className="text-sm text-gray-600">{meal.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {eatenCalories} / {mealCalories} kcal
                        </p>
                        <p className="text-sm text-gray-600">
                          {eatenCount}/{meal.foods.length} itens consumidos
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <Progress value={(eatenCalories / mealCalories) * 100} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Meal Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              {selectedMeal && <selectedMeal.icon className="size-6 text-indigo-600" />}
              {selectedMeal?.name}
            </DialogTitle>
            <DialogDescription>
              {selectedMeal?.time} • {selectedMeal?.foods.reduce((sum, food) => sum + food.calories, 0)} kcal total
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-4">
            {selectedMeal?.foods.map((food) => (
              <div
                key={food.id}
                className={`p-4 rounded-lg border transition-all ${
                  food.eaten
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className="font-semibold">{food.name}</h4>
                      {food.eaten && (
                        <Badge className="bg-green-600">
                          <Check className="size-3 mr-1" />
                          Consumido
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{food.quantity}</p>
                    <div className="grid grid-cols-4 gap-3 text-sm">
                      <div className="bg-white rounded p-2 text-center">
                        <p className="text-gray-600 text-xs">Calorias</p>
                        <p className="font-bold">{food.calories}</p>
                      </div>
                      <div className="bg-white rounded p-2 text-center">
                        <p className="text-gray-600 text-xs">Proteína</p>
                        <p className="font-bold text-blue-600">{food.protein}g</p>
                      </div>
                      <div className="bg-white rounded p-2 text-center">
                        <p className="text-gray-600 text-xs">Carbs</p>
                        <p className="font-bold text-green-600">{food.carbs}g</p>
                      </div>
                      <div className="bg-white rounded p-2 text-center">
                        <p className="text-gray-600 text-xs">Gordura</p>
                        <p className="font-bold text-orange-600">{food.fat}g</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={food.eaten ? 'default' : 'outline'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFoodEaten(selectedMeal.id, food.id);
                    }}
                  >
                    {food.eaten ? 'Consumido' : 'Marcar'}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button onClick={() => setIsDialogOpen(false)}>
              Fechar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
