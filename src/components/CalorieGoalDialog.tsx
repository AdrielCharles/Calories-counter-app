import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { toast } from 'sonner';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentGoal: number;
  onGoalUpdated: () => void;
}

const presets = [1200, 1500, 1750, 2000, 2500, 3000];

const CalorieGoalDialog = ({ open, onOpenChange, currentGoal, onGoalUpdated }: Props) => {
  const [goal, setGoal] = useState(currentGoal);
  const { updateProfile } = useAuth();

  const handleSave = async () => {
    await updateProfile({ calorie_goal: goal } as any);
    toast.success(`Calorie goal set to ${goal} Kcal`);
    onGoalUpdated();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>Set Daily Calorie Goal</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {presets.map(p => (
              <button
                key={p}
                onClick={() => setGoal(p)}
                className={`py-2 rounded-lg text-sm font-medium transition-colors ${
                  goal === p ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <div>
            <label className="text-sm text-muted-foreground">Or enter custom goal</label>
            <input
              type="number"
              value={goal}
              onChange={e => setGoal(Number(e.target.value))}
              className="w-full mt-1 p-3 rounded-lg border border-input bg-card text-foreground"
              min={500}
              max={10000}
            />
          </div>
          <button onClick={handleSave} className="btn-burn w-full">Save Goal</button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CalorieGoalDialog;
