import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import BottomNav from '@/components/BottomNav';
import AddMealDialog from '@/components/AddMealDialog';
import ActivityDialog from '@/components/ActivityDialog';
import CalorieGoalDialog from '@/components/CalorieGoalDialog';
import avocadoToast from '@/assets/avocado-toast.jpg';
import fruitSalad from '@/assets/fruit-salad.jpg';

import { ArrowLeft, Droplets, Dumbbell, Timer, Plus } from 'lucide-react';

const DashboardScreen = () => {
  const { profile, user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [activity, setActivity] = useState<any>(null);
  const [meals, setMeals] = useState<any[]>([]);
  const [mealDialogOpen, setMealDialogOpen] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState('Breakfast');
  const [activityDialogOpen, setActivityDialogOpen] = useState(false);

  const fetchData = useCallback(() => {
    if (!user) return;
    const today = new Date().toISOString().split('T')[0];

    supabase.from('daily_activity').select('*').eq('user_id', user.id).eq('date', today).single()
      .then(({ data }) => {
        if (data) setActivity(data);
        else {
          supabase.from('daily_activity').insert({ user_id: user.id, date: today }).select().single()
            .then(({ data }) => setActivity(data));
        }
      });

    supabase.from('meals').select('*').eq('user_id', user.id).order('logged_at', { ascending: false }).limit(50)
      .then(({ data }) => setMeals(data || []));
  }, [user]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const today = new Date().toISOString().split('T')[0];
  const todayMeals = meals.filter(m => m.logged_at?.startsWith(today));

  const calorieGoal = (profile as any)?.calorie_goal || 1750;
  const [goalDialogOpen, setGoalDialogOpen] = useState(false);
  const consumed = todayMeals.reduce((sum, m) => sum + (Number(m.calories) || 0), 0);
  const remaining = calorieGoal - consumed;
  const exceeded = remaining < 0;

  const getMealTypeCalories = (type: string) =>
    todayMeals.filter(m => m.meal_type?.toLowerCase() === type.toLowerCase())
      .reduce((sum, m) => sum + (Number(m.calories) || 0), 0);

  const bmi = profile?.height_cm && profile?.weight_kg
    ? (Number(profile.weight_kg) / Math.pow(Number(profile.height_cm) / 100, 2)).toFixed(1)
    : null;

  const bmiCategory = bmi
    ? Number(bmi) < 18.5 ? 'Underweight' : Number(bmi) < 25 ? 'Normal' : Number(bmi) < 30 ? 'Overweight' : 'Obesity'
    : 'Set height & weight in profile';

  const openMealDialog = (type: string) => {
    setSelectedMealType(type);
    setMealDialogOpen(true);
  };

  return (
    <div className="screen-container">
      <div className="flex-1 overflow-y-auto pb-20">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-lg">
              {profile?.full_name?.[0] || 'U'}
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Hello,</p>
              <p className="font-semibold">{profile?.full_name || 'User'}</p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm mb-6">complete your daily Nutrition</p>

          {/* Calorie Ring */}
          <div className="bg-card rounded-2xl p-5 mb-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-3">Your Program</h3>
            <div className="flex items-center gap-6">
              <div className="relative w-28 h-28">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="42" fill="none" stroke="hsl(var(--border))" strokeWidth="8" />
                  <circle cx="50" cy="50" r="42" fill="none" stroke={exceeded ? 'hsl(var(--destructive))' : 'hsl(var(--primary))'} strokeWidth="8"
                    strokeDasharray={`${Math.min((consumed / calorieGoal) * 264, 264)} 264`} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-muted-foreground">{exceeded ? 'Exceeded' : 'Remaining'}</span>
                  <span className={`text-lg font-bold ${exceeded ? 'text-destructive' : ''}`}>{exceeded ? `+${Math.abs(remaining)}` : remaining}</span>
                  <span className="text-[10px] text-muted-foreground">Kcal</span>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${exceeded ? 'bg-destructive' : 'bg-primary'}`} />
                  <span className="text-muted-foreground">{consumed} Kcal consumed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-border" />
                  <button onClick={() => setGoalDialogOpen(true)} className="text-muted-foreground underline underline-offset-2">
                    {calorieGoal} Kcal goal ✎
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Meal Notes */}
          <h3 className="font-semibold mb-3">Meal notes</h3>
          <div className="space-y-3 mb-6">
            {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map(meal => {
              const mealData = todayMeals.filter(m => m.meal_type?.toLowerCase() === meal.toLowerCase());
              const mealCalories = getMealTypeCalories(meal);
              const latestMeal = mealData[0];
              return (
                <button
                  key={meal}
                  onClick={() => {
                    if (latestMeal) navigate(`/meal/${latestMeal.id}`);
                    else openMealDialog(meal);
                  }}
                  className="bg-card rounded-xl p-4 flex items-center gap-3 w-full text-left"
                >
                  <span className="text-lg">
                    {meal === 'Breakfast' ? '🍳' : meal === 'Lunch' ? '🥗' : meal === 'Dinner' ? '🍽️' : '🍎'}
                  </span>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{meal}</p>
                    <p className="text-xs text-muted-foreground">
                      {mealData.length > 0 ? `${latestMeal.name} · ${mealCalories} kcal` : 'Tap to add'}
                    </p>
                  </div>
                  {mealData.length > 0 ? (
                    <ArrowLeft className="w-4 h-4 rotate-180 text-muted-foreground" />
                  ) : (
                    <Plus className="w-4 h-4 text-primary" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Daily Activity */}
          <h3 className="font-semibold mb-3">Daily Activity</h3>
          <div className="grid grid-cols-3 gap-3 mb-6">
            <button onClick={() => setActivityDialogOpen(true)} className="bg-card rounded-xl p-3 text-center">
              <Droplets className="w-5 h-5 mx-auto text-primary mb-1" />
              <p className="text-xs font-medium">Drink water</p>
              <p className="text-xs text-muted-foreground">{activity?.water_cups || 0}/{activity?.water_goal || 12} cups</p>
            </button>
            <button onClick={() => setActivityDialogOpen(true)} className="bg-card rounded-xl p-3 text-center">
              <Dumbbell className="w-5 h-5 mx-auto text-primary mb-1" />
              <p className="text-xs font-medium">Workout</p>
              <p className="text-xs text-muted-foreground">{activity?.workout_exercises || 0} exercise</p>
            </button>
            <button onClick={() => setActivityDialogOpen(true)} className="bg-card rounded-xl p-3 text-center">
              <Timer className="w-5 h-5 mx-auto text-primary mb-1" />
              <p className="text-xs font-medium">Fasting Time</p>
              <p className="text-xs text-muted-foreground">{activity?.fasting_hours || 0}/{activity?.fasting_goal || 8} hours</p>
            </button>
          </div>

          {/* BMI */}
          <div className="bg-card rounded-2xl p-5 mb-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium">Current BMI</p>
              <span className={`text-2xl font-bold ${
                bmi ? (Number(bmi) < 18.5 ? 'text-yellow-500' : Number(bmi) < 25 ? 'text-primary' : Number(bmi) < 30 ? 'text-orange-500' : 'text-destructive') : 'text-muted-foreground'
              }`}>{bmi || '—'}</span>
            </div>
            <p className={`text-xs font-medium ${
              bmi ? (Number(bmi) < 18.5 ? 'text-yellow-500' : Number(bmi) < 25 ? 'text-primary' : Number(bmi) < 30 ? 'text-orange-500' : 'text-destructive') : 'text-muted-foreground'
            }`}>{bmiCategory}</p>
            {profile?.height_cm && profile?.weight_kg && (
              <p className="text-[10px] text-muted-foreground mt-1">
                Based on {Number(profile.height_cm)} cm / {Number(profile.weight_kg)} kg
              </p>
            )}
          </div>

          {/* Suggestions */}
          <h3 className="font-semibold mb-3">Diet Breakfast Suggestion</h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            <div className="min-w-[140px] rounded-xl overflow-hidden bg-card">
              <img src={avocadoToast} alt="Avocado toast" className="w-full h-24 object-cover" loading="lazy" width={512} height={512} />
              <p className="p-2 text-xs font-medium">Avocado toast with half fried egg</p>
            </div>
            <div className="min-w-[140px] rounded-xl overflow-hidden bg-card">
              <img src={fruitSalad} alt="Fruit salad" className="w-full h-24 object-cover" loading="lazy" width={512} height={512} />
              <p className="p-2 text-xs font-medium">Fruit salad with chia seeds and curd</p>
            </div>
          </div>
        </div>
      </div>

      <AddMealDialog
        open={mealDialogOpen}
        onOpenChange={setMealDialogOpen}
        mealType={selectedMealType}
        onMealAdded={fetchData}
      />
      <ActivityDialog
        open={activityDialogOpen}
        onOpenChange={setActivityDialogOpen}
        activity={activity}
        onActivityUpdated={fetchData}
      />
      <CalorieGoalDialog
        open={goalDialogOpen}
        onOpenChange={setGoalDialogOpen}
        currentGoal={calorieGoal}
        onGoalUpdated={refreshProfile}
      />

      <BottomNav />
    </div>
  );
};

export default DashboardScreen;
