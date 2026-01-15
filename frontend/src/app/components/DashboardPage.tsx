import { useAuth } from '@/app/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Progress } from '@/app/components/ui/progress';
import { Activity, Apple, Dumbbell, TrendingUp, Flame, Target, Clock } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const weeklyWorkoutData = [
  { dia: 'Seg', treinos: 1, calorias: 450 },
  { dia: 'Ter', treinos: 1, calorias: 380 },
  { dia: 'Qua', treinos: 0, calorias: 0 },
  { dia: 'Qui', treinos: 1, calorias: 520 },
  { dia: 'Sex', treinos: 1, calorias: 410 },
  { dia: 'Sáb', treinos: 1, calorias: 600 },
  { dia: 'Dom', treinos: 0, calorias: 0 },
];

const nutritionData = [
  { name: 'Proteínas', value: 30, color: '#3b82f6' },
  { name: 'Carboidratos', value: 45, color: '#10b981' },
  { name: 'Gorduras', value: 25, color: '#f59e0b' },
];

const weightProgressData = [
  { semana: 'Sem 1', peso: 82 },
  { semana: 'Sem 2', peso: 81.5 },
  { semana: 'Sem 3', peso: 81.2 },
  { semana: 'Sem 4', peso: 80.8 },
  { semana: 'Sem 5', peso: 80.5 },
  { semana: 'Sem 6', peso: 80 },
];

export function DashboardPage() {
  const { user } = useAuth();

  const todayWorkout = {
    completed: 3,
    total: 5,
    exercises: [
      { name: 'Supino Reto', sets: '4x12', completed: true },
      { name: 'Desenvolvimento', sets: '3x10', completed: true },
      { name: 'Crucifixo', sets: '3x12', completed: true },
      { name: 'Tríceps Testa', sets: '3x15', completed: false },
      { name: 'Tríceps Corda', sets: '3x15', completed: false },
    ]
  };

  const todayNutrition = {
    consumed: 1850,
    target: 2200,
    protein: 120,
    carbs: 180,
    fat: 55,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Olá, {user?.name}! 👋</h1>
        <p className="text-gray-600 mt-1">Aqui está seu progresso de hoje</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Treinos esta semana
            </CardTitle>
            <Dumbbell className="size-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 treinos</div>
            <p className="text-xs text-gray-600 mt-1">
              <span className="text-green-600">+20%</span> vs. semana passada
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Calorias queimadas
            </CardTitle>
            <Flame className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2.360 kcal</div>
            <p className="text-xs text-gray-600 mt-1">
              <span className="text-green-600">+12%</span> vs. semana passada
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Peso atual
            </CardTitle>
            <TrendingUp className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{user?.peso} kg</div>
            <p className="text-xs text-gray-600 mt-1">
              <span className="text-green-600">-2kg</span> este mês
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Meta diária
            </CardTitle>
            <Target className="size-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84%</div>
            <p className="text-xs text-gray-600 mt-1">
              Calorias e macros no alvo
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Treino de Hoje */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Treino de Hoje</CardTitle>
                <CardDescription>Peito e Tríceps</CardDescription>
              </div>
              <Activity className="size-8 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progresso</span>
                <span className="font-medium">{todayWorkout.completed}/{todayWorkout.total} exercícios</span>
              </div>
              <Progress value={(todayWorkout.completed / todayWorkout.total) * 100} />
            </div>

            <div className="space-y-2">
              {todayWorkout.exercises.map((exercise, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border ${
                    exercise.completed ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`size-2 rounded-full ${exercise.completed ? 'bg-green-500' : 'bg-gray-400'}`} />
                    <div>
                      <p className={`font-medium ${exercise.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                        {exercise.name}
                      </p>
                      <p className="text-sm text-gray-500">{exercise.sets}</p>
                    </div>
                  </div>
                  {exercise.completed && (
                    <span className="text-green-600 text-sm font-medium">✓ Completo</span>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Nutrição de Hoje */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Nutrição de Hoje</CardTitle>
                <CardDescription>Acompanhe suas calorias</CardDescription>
              </div>
              <Apple className="size-8 text-green-600" />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Calorias consumidas</span>
                <span className="font-medium">{todayNutrition.consumed} / {todayNutrition.target} kcal</span>
              </div>
              <Progress value={(todayNutrition.consumed / todayNutrition.target) * 100} />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Proteínas</p>
                <p className="text-xl font-bold text-blue-600">{todayNutrition.protein}g</p>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Carboidratos</p>
                <p className="text-xl font-bold text-green-600">{todayNutrition.carbs}g</p>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-gray-600">Gorduras</p>
                <p className="text-xl font-bold text-orange-600">{todayNutrition.fat}g</p>
              </div>
            </div>

            <div className="h-[180px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={nutritionData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {nutritionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Atividade Semanal */}
        <Card>
          <CardHeader>
            <CardTitle>Atividade Semanal</CardTitle>
            <CardDescription>Treinos e calorias queimadas</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyWorkoutData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="dia" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="calorias" fill="#6366f1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Progresso de Peso */}
        <Card>
          <CardHeader>
            <CardTitle>Progresso de Peso</CardTitle>
            <CardDescription>Últimas 6 semanas</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weightProgressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="semana" />
                <YAxis domain={[78, 83]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="peso" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
