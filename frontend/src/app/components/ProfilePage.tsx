import { useState } from 'react';
import { useAuth } from '@/app/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/app/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { User, Settings, Target, Activity, Bell, Lock, LogOut } from 'lucide-react';
import { toast } from 'sonner';

export function ProfilePage() {
  const { user, logout, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    peso: user?.peso || 0,
    altura: user?.altura || 0,
    objetivo: user?.objetivo || '',
  });

  const handleSave = () => {
    updateUser(formData);
    setIsEditing(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const handleLogout = () => {
    logout();
    toast.success('Logout realizado com sucesso!');
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const calculateIMC = () => {
    if (!user?.peso || !user?.altura) return 0;
    const alturaMetros = user.altura / 100;
    return (user.peso / (alturaMetros * alturaMetros)).toFixed(1);
  };

  const getIMCCategory = (imc: number) => {
    if (imc < 18.5) return { text: 'Abaixo do peso', color: 'text-blue-600' };
    if (imc < 25) return { text: 'Peso normal', color: 'text-green-600' };
    if (imc < 30) return { text: 'Sobrepeso', color: 'text-yellow-600' };
    return { text: 'Obesidade', color: 'text-red-600' };
  };

  const imc = parseFloat(calculateIMC());
  const imcCategory = getIMCCategory(imc);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Perfil</h1>
        <p className="text-gray-600 mt-1">Gerencie suas informações pessoais</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <Card className="lg:col-span-1">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <Avatar className="size-24">
                <AvatarImage src={user?.avatar} />
                <AvatarFallback className="text-2xl">
                  {user?.name ? getInitials(user.name) : 'U'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <p className="text-gray-600">{user?.email}</p>
              </div>
              <div className="w-full pt-4 border-t space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Peso</span>
                  <span className="font-semibold">{user?.peso} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Altura</span>
                  <span className="font-semibold">{user?.altura} cm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">IMC</span>
                  <span className={`font-semibold ${imcCategory.color}`}>
                    {calculateIMC()}
                  </span>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm text-gray-600">Objetivo</p>
                  <p className="font-semibold mt-1">{user?.objetivo}</p>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full"
                onClick={handleLogout}
              >
                <LogOut className="size-4 mr-2" />
                Sair da Conta
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Settings Tabs */}
        <Card className="lg:col-span-2">
          <Tabs defaultValue="personal" className="w-full">
            <CardHeader>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="personal">
                  <User className="size-4 mr-2" />
                  Pessoal
                </TabsTrigger>
                <TabsTrigger value="goals">
                  <Target className="size-4 mr-2" />
                  Metas
                </TabsTrigger>
                <TabsTrigger value="preferences">
                  <Settings className="size-4 mr-2" />
                  Preferências
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Personal Tab */}
              <TabsContent value="personal" className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="peso">Peso (kg)</Label>
                      <Input
                        id="peso"
                        type="number"
                        value={formData.peso}
                        onChange={(e) => setFormData({ ...formData, peso: parseFloat(e.target.value) })}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="altura">Altura (cm)</Label>
                      <Input
                        id="altura"
                        type="number"
                        value={formData.altura}
                        onChange={(e) => setFormData({ ...formData, altura: parseFloat(e.target.value) })}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="objetivo">Objetivo</Label>
                    <Select
                      value={formData.objetivo}
                      onValueChange={(value) => setFormData({ ...formData, objetivo: value })}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Perda de peso">Perda de peso</SelectItem>
                        <SelectItem value="Ganho de massa muscular">Ganho de massa muscular</SelectItem>
                        <SelectItem value="Manter forma">Manter forma</SelectItem>
                        <SelectItem value="Melhorar condicionamento">Melhorar condicionamento</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex gap-2 pt-4">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} className="flex-1">
                          Salvar Alterações
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => {
                            setIsEditing(false);
                            setFormData({
                              name: user?.name || '',
                              email: user?.email || '',
                              peso: user?.peso || 0,
                              altura: user?.altura || 0,
                              objetivo: user?.objetivo || '',
                            });
                          }}
                          className="flex-1"
                        >
                          Cancelar
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} className="w-full">
                        Editar Perfil
                      </Button>
                    )}
                  </div>
                </div>
              </TabsContent>

              {/* Goals Tab */}
              <TabsContent value="goals" className="space-y-4">
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Metas Nutricionais</CardTitle>
                      <CardDescription>Configure suas metas diárias</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label>Calorias diárias</Label>
                        <Input type="number" defaultValue="2200" />
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="space-y-2">
                          <Label>Proteínas (g)</Label>
                          <Input type="number" defaultValue="180" />
                        </div>
                        <div className="space-y-2">
                          <Label>Carboidratos (g)</Label>
                          <Input type="number" defaultValue="220" />
                        </div>
                        <div className="space-y-2">
                          <Label>Gorduras (g)</Label>
                          <Input type="number" defaultValue="60" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Metas de Treino</CardTitle>
                      <CardDescription>Estabeleça suas metas semanais</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label>Treinos por semana</Label>
                        <Input type="number" defaultValue="5" />
                      </div>
                      <div className="space-y-2">
                        <Label>Peso alvo (kg)</Label>
                        <Input type="number" defaultValue="75" />
                      </div>
                      <div className="space-y-2">
                        <Label>Data para atingir meta</Label>
                        <Input type="date" />
                      </div>
                    </CardContent>
                  </Card>

                  <Button className="w-full">Salvar Metas</Button>
                </div>
              </TabsContent>

              {/* Preferences Tab */}
              <TabsContent value="preferences" className="space-y-4">
                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Notificações</CardTitle>
                      <CardDescription>Configure seus lembretes</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Lembrete de treino</Label>
                          <p className="text-sm text-gray-600">Receba lembretes dos seus treinos</p>
                        </div>
                        <input type="checkbox" defaultChecked className="toggle" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Lembrete de refeições</Label>
                          <p className="text-sm text-gray-600">Lembretes para suas refeições</p>
                        </div>
                        <input type="checkbox" defaultChecked className="toggle" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>Lembrete de água</Label>
                          <p className="text-sm text-gray-600">Lembre-se de se hidratar</p>
                        </div>
                        <input type="checkbox" className="toggle" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Unidades</CardTitle>
                      <CardDescription>Escolha as unidades de medida</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <Label>Sistema de medida</Label>
                        <Select defaultValue="metric">
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="metric">Métrico (kg, cm)</SelectItem>
                            <SelectItem value="imperial">Imperial (lb, in)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Segurança</CardTitle>
                      <CardDescription>Gerencie sua senha</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full">
                        <Lock className="size-4 mr-2" />
                        Alterar Senha
                      </Button>
                    </CardContent>
                  </Card>

                  <Button className="w-full">Salvar Preferências</Button>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
