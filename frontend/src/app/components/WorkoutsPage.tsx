import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/app/components/ui/dialog';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Dumbbell, Plus, Clock, Flame, TrendingUp, CheckCircle2, PlayCircle } from 'lucide-react';
import { toast } from 'sonner';

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
  weight?: number;
  rest: number;
  muscleGroup: string;
  completed: boolean;
}

interface Workout {
  id: string;
  day: string;
  name: string;
  duration: number;
  calories: number;
  exercises: Exercise[];
  completed: boolean;
}

const initialWorkouts: Workout[] = [
  {
    id: '1',
    day: 'Segunda-feira',
    name: 'Peito e Tríceps',
    duration: 60,
    calories: 450,
    completed: false,
    exercises: [
      { id: '1', name: 'Supino Reto', sets: 4, reps: 12, weight: 60, rest: 90, muscleGroup: 'Peito', completed: false },
      { id: '2', name: 'Supino Inclinado', sets: 4, reps: 10, weight: 50, rest: 90, muscleGroup: 'Peito', completed: false },
      { id: '3', name: 'Crucifixo', sets: 3, reps: 12, weight: 20, rest: 60, muscleGroup: 'Peito', completed: false },
      { id: '4', name: 'Tríceps Testa', sets: 3, reps: 15, weight: 25, rest: 60, muscleGroup: 'Tríceps', completed: false },
      { id: '5', name: 'Tríceps Corda', sets: 3, reps: 15, weight: 30, rest: 60, muscleGroup: 'Tríceps', completed: false },
    ]
  },
  {
    id: '2',
    day: 'Terça-feira',
    name: 'Costas e Bíceps',
    duration: 65,
    calories: 480,
    completed: false,
    exercises: [
      { id: '6', name: 'Barra Fixa', sets: 4, reps: 10, rest: 90, muscleGroup: 'Costas', completed: false },
      { id: '7', name: 'Remada Curvada', sets: 4, reps: 12, weight: 50, rest: 90, muscleGroup: 'Costas', completed: false },
      { id: '8', name: 'Pulley', sets: 3, reps: 12, weight: 45, rest: 60, muscleGroup: 'Costas', completed: false },
      { id: '9', name: 'Rosca Direta', sets: 3, reps: 12, weight: 25, rest: 60, muscleGroup: 'Bíceps', completed: false },
      { id: '10', name: 'Rosca Martelo', sets: 3, reps: 12, weight: 20, rest: 60, muscleGroup: 'Bíceps', completed: false },
    ]
  },
  {
    id: '3',
    day: 'Quarta-feira',
    name: 'Descanso / Cardio Leve',
    duration: 30,
    calories: 200,
    completed: false,
    exercises: [
      { id: '11', name: 'Caminhada', sets: 1, reps: 30, rest: 0, muscleGroup: 'Cardio', completed: false },
      { id: '12', name: 'Alongamento', sets: 1, reps: 15, rest: 0, muscleGroup: 'Flexibilidade', completed: false },
    ]
  },
  {
    id: '4',
    day: 'Quinta-feira',
    name: 'Ombros e Abdômen',
    duration: 55,
    calories: 420,
    completed: false,
    exercises: [
      { id: '13', name: 'Desenvolvimento', sets: 4, reps: 10, weight: 40, rest: 90, muscleGroup: 'Ombros', completed: false },
      { id: '14', name: 'Elevação Lateral', sets: 4, reps: 12, weight: 12, rest: 60, muscleGroup: 'Ombros', completed: false },
      { id: '15', name: 'Elevação Frontal', sets: 3, reps: 12, weight: 12, rest: 60, muscleGroup: 'Ombros', completed: false },
      { id: '16', name: 'Abdominal Supra', sets: 4, reps: 20, rest: 45, muscleGroup: 'Abdômen', completed: false },
      { id: '17', name: 'Prancha', sets: 3, reps: 60, rest: 45, muscleGroup: 'Abdômen', completed: false },
    ]
  },
  {
    id: '5',
    day: 'Sexta-feira',
    name: 'Pernas',
    duration: 70,
    calories: 550,
    completed: false,
    exercises: [
      { id: '18', name: 'Agachamento', sets: 4, reps: 12, weight: 80, rest: 120, muscleGroup: 'Pernas', completed: false },
      { id: '19', name: 'Leg Press', sets: 4, reps: 15, weight: 150, rest: 90, muscleGroup: 'Pernas', completed: false },
      { id: '20', name: 'Cadeira Extensora', sets: 3, reps: 15, weight: 40, rest: 60, muscleGroup: 'Pernas', completed: false },
      { id: '21', name: 'Cadeira Flexora', sets: 3, reps: 15, weight: 35, rest: 60, muscleGroup: 'Pernas', completed: false },
      { id: '22', name: 'Panturrilha', sets: 4, reps: 20, weight: 50, rest: 45, muscleGroup: 'Pernas', completed: false },
    ]
  },
  {
    id: '6',
    day: 'Sábado',
    name: 'Treino Funcional',
    duration: 45,
    calories: 380,
    completed: false,
    exercises: [
      { id: '23', name: 'Burpees', sets: 4, reps: 15, rest: 60, muscleGroup: 'Full Body', completed: false },
      { id: '24', name: 'Mountain Climbers', sets: 4, reps: 20, rest: 45, muscleGroup: 'Full Body', completed: false },
      { id: '25', name: 'Kettlebell Swing', sets: 3, reps: 15, weight: 20, rest: 60, muscleGroup: 'Full Body', completed: false },
    ]
  },
  {
    id: '7',
    day: 'Domingo',
    name: 'Descanso',
    duration: 0,
    calories: 0,
    completed: false,
    exercises: []
  },
];

export function WorkoutsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>(initialWorkouts);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleStartWorkout = (workout: Workout) => {
    setSelectedWorkout(workout);
    setIsDialogOpen(true);
  };

  const toggleExerciseComplete = (workoutId: string, exerciseId: string) => {
    setWorkouts(prev => prev.map(workout => {
      if (workout.id === workoutId) {
        const updatedExercises = workout.exercises.map(ex =>
          ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
        );
        const allCompleted = updatedExercises.every(ex => ex.completed);
        return { ...workout, exercises: updatedExercises, completed: allCompleted };
      }
      return workout;
    }));

    if (selectedWorkout?.id === workoutId) {
      setSelectedWorkout(prev => {
        if (!prev) return null;
        const updatedExercises = prev.exercises.map(ex =>
          ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
        );
        return { ...prev, exercises: updatedExercises };
      });
    }
  };

  const finishWorkout = () => {
    if (selectedWorkout) {
      const allCompleted = selectedWorkout.exercises.every(ex => ex.completed);
      if (allCompleted) {
        toast.success('Treino concluído com sucesso! 🎉');
      } else {
        toast.info('Treino salvo! Continue na próxima sessão.');
      }
      setIsDialogOpen(false);
      setSelectedWorkout(null);
    }
  };

  const completedWorkouts = workouts.filter(w => w.completed).length;
  const totalCaloriesBurned = workouts.filter(w => w.completed).reduce((acc, w) => acc + w.calories, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Gestão de Treinos</h1>
        <p className="text-gray-600 mt-1">Acompanhe e gerencie seus treinos semanais</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Treinos Semanais
            </CardTitle>
            <Dumbbell className="size-4 text-indigo-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedWorkouts}/7</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Calorias Queimadas
            </CardTitle>
            <Flame className="size-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCaloriesBurned} kcal</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Tempo Total
            </CardTitle>
            <Clock className="size-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {workouts.filter(w => w.completed).reduce((acc, w) => acc + w.duration, 0)} min
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Taxa de Conclusão
            </CardTitle>
            <TrendingUp className="size-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((completedWorkouts / workouts.length) * 100)}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Cronograma Semanal</CardTitle>
          <CardDescription>Clique em um treino para iniciar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {workouts.map((workout) => (
              <Card 
                key={workout.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  workout.completed ? 'border-green-500 bg-green-50' : 'hover:border-indigo-400'
                }`}
                onClick={() => handleStartWorkout(workout)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-base">{workout.day}</CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {workout.name}
                      </CardDescription>
                    </div>
                    {workout.completed && (
                      <CheckCircle2 className="size-5 text-green-600" />
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="size-4" />
                    <span>{workout.duration} min</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Flame className="size-4" />
                    <span>{workout.calories} kcal</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Dumbbell className="size-4" />
                    <span>{workout.exercises.length} exercícios</span>
                  </div>
                  {!workout.completed && workout.exercises.length > 0 && (
                    <Button className="w-full mt-3" size="sm">
                      <PlayCircle className="size-4 mr-2" />
                      Iniciar Treino
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Workout Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedWorkout?.name}</DialogTitle>
            <DialogDescription>
              {selectedWorkout?.day} • {selectedWorkout?.duration} min • {selectedWorkout?.calories} kcal
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {selectedWorkout?.exercises.map((exercise, index) => (
              <div
                key={exercise.id}
                className={`p-4 rounded-lg border ${
                  exercise.completed
                    ? 'bg-green-50 border-green-200'
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="flex items-center justify-center size-8 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-semibold">{exercise.name}</h4>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {exercise.muscleGroup}
                        </Badge>
                      </div>
                    </div>
                    <div className="ml-11 space-y-1 text-sm text-gray-600">
                      <p>• {exercise.sets} séries de {exercise.reps} repetições</p>
                      {exercise.weight && <p>• Carga: {exercise.weight}kg</p>}
                      <p>• Descanso: {exercise.rest}s</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant={exercise.completed ? 'default' : 'outline'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExerciseComplete(selectedWorkout.id, exercise.id);
                    }}
                  >
                    {exercise.completed ? (
                      <>
                        <CheckCircle2 className="size-4 mr-2" />
                        Completo
                      </>
                    ) : (
                      'Marcar'
                    )}
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={finishWorkout}>
              Finalizar Treino
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
