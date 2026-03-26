import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Droplets, Dumbbell, Timer } from 'lucide-react';

interface ActivityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activity: any;
  onActivityUpdated: () => void;
}

const ActivityDialog = ({ open, onOpenChange, activity, onActivityUpdated }: ActivityDialogProps) => {
  const [waterCups, setWaterCups] = useState('0');
  const [workoutMinutes, setWorkoutMinutes] = useState('0');
  const [workoutExercises, setWorkoutExercises] = useState('0');
  const [fastingHours, setFastingHours] = useState('0');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (activity) {
      setWaterCups(String(activity.water_cups || 0));
      setWorkoutMinutes(String(activity.workout_minutes || 0));
      setWorkoutExercises(String(activity.workout_exercises || 0));
      setFastingHours(String(activity.fasting_hours || 0));
    }
  }, [activity]);

  const handleSave = async () => {
    if (!activity?.id) return;
    setSaving(true);
    const { error } = await supabase.from('daily_activity').update({
      water_cups: Number(waterCups) || 0,
      workout_minutes: Number(workoutMinutes) || 0,
      workout_exercises: Number(workoutExercises) || 0,
      fasting_hours: Number(fastingHours) || 0,
    }).eq('id', activity.id);
    setSaving(false);
    if (error) {
      toast.error('Failed to update activity');
    } else {
      toast.success('Activity updated!');
      onActivityUpdated();
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[350px] rounded-2xl">
        <DialogHeader>
          <DialogTitle>Update Daily Activity</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div className="flex items-center gap-3">
            <Droplets className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1">
              <Label htmlFor="water">Water (cups)</Label>
              <Input id="water" type="number" value={waterCups} onChange={e => setWaterCups(e.target.value)} />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dumbbell className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1 grid grid-cols-2 gap-2">
              <div>
                <Label htmlFor="workout-min" className="text-xs">Minutes</Label>
                <Input id="workout-min" type="number" value={workoutMinutes} onChange={e => setWorkoutMinutes(e.target.value)} />
              </div>
              <div>
                <Label htmlFor="workout-ex" className="text-xs">Exercises</Label>
                <Input id="workout-ex" type="number" value={workoutExercises} onChange={e => setWorkoutExercises(e.target.value)} />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Timer className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1">
              <Label htmlFor="fasting">Fasting (hours)</Label>
              <Input id="fasting" type="number" value={fastingHours} onChange={e => setFastingHours(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? 'Saving...' : 'Update Activity'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ActivityDialog;
