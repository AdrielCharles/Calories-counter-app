import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import BottomNav from '@/components/BottomNav';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Footprints, Brain, Timer, Dumbbell } from 'lucide-react';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const StatisticsScreen = () => {
  const { user, profile } = useAuth();
  const [weightData, setWeightData] = useState<any[]>([]);

  useEffect(() => {
    if (!user) return;
    supabase.from('weight_logs').select('*').eq('user_id', user.id).order('logged_at', { ascending: true }).limit(7)
      .then(({ data }) => {
        if (data && data.length > 0) {
          setWeightData(data.map((d, i) => ({ day: daysOfWeek[i % 7], weight: Number(d.weight_kg) })));
        } else {
          const w = Number(profile?.weight_kg) || 75;
          setWeightData(daysOfWeek.map(d => ({ day: d, weight: w + (Math.random() - 0.5) * 4 })));
        }
      });
  }, [user, profile]);

  return (
    <div className="screen-container">
      <div className="flex-1 overflow-y-auto pb-20 p-6">
        <h1 className="text-xl font-semibold mb-6">Statistic</h1>

        {/* Weight Chart */}
        <div className="bg-card rounded-2xl p-4 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-medium">Current Weight</h3>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span>{profile?.weight_kg || 75} kg</span>
              <span>60 kg</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={weightData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis hide />
              <Line type="monotone" dataKey="weight" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 3, fill: 'hsl(var(--primary))' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Progress */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Your Progress</h3>
          <button className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full">Today</button>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-card rounded-xl p-4 text-center">
            <Dumbbell className="w-6 h-6 mx-auto text-primary mb-2" />
            <p className="text-sm font-medium">Workouts</p>
            <p className="text-xs text-muted-foreground">1h 30min</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center">
            <span className="text-2xl block mb-1">🍽️</span>
            <p className="text-sm font-medium">Kurang</p>
            <p className="text-xs text-muted-foreground">Nutrition</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center">
            <Footprints className="w-6 h-6 mx-auto text-green-600 mb-2" />
            <p className="text-sm font-medium">10000 Steps</p>
            <p className="text-xs text-muted-foreground">Walking</p>
          </div>
          <div className="bg-card rounded-xl p-4 text-center">
            <Brain className="w-6 h-6 mx-auto text-purple-500 mb-2" />
            <p className="text-sm font-medium">Meditations</p>
            <p className="text-xs text-muted-foreground">0-45 Min.</p>
          </div>
        </div>

        {/* BMI Scale */}
        <div className="bg-card rounded-2xl p-5">
          <p className="text-sm font-medium mb-3">BMI Scale</p>
          <div className="flex justify-between">
            {['Underweight', 'Normal', 'Overweight', 'Obese'].map((label, i) => {
              const colors = ['bg-blue-400', 'bg-green-400', 'bg-yellow-400', 'bg-red-400'];
              return (
                <div key={label} className="text-center flex-1">
                  <div className={`h-2 ${colors[i]} ${i === 0 ? 'rounded-l-full' : ''} ${i === 3 ? 'rounded-r-full' : ''}`} />
                  <p className="text-[9px] text-muted-foreground mt-1">{label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default StatisticsScreen;
