import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface AddMealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mealType: string;
  onMealAdded: () => void;
}

const AddMealDialog = ({ open, onOpenChange, mealType, onMealAdded }: AddMealDialogProps) => {
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbs, setCarbs] = useState('');
  const [fat, setFat] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user || !name.trim()) {
      toast.error('Please enter a meal name');
      return;
    }
    setSaving(true);
    const { error } = await supabase.from('meals').insert({
      user_id: user.id,
      name: name.trim(),
      meal_type: mealType.toLowerCase(),
      calories: Number(calories) || 0,
      protein_g: Number(protein) || 0,
      carbs_g: Number(carbs) || 0,
      fat_g: Number(fat) || 0,
    });
    setSaving(false);
    if (error) {
      toast.error('Failed to add meal');
    } else {
      toast.success(`${mealType} added!`);
      setName(''); setCalories(''); setProtein(''); setCarbs(''); setFat('');
      onMealAdded();
      onOpenChange(false);
    }
  };

  const emoji = mealType === 'Breakfast' ? '🍳' : mealType === 'Lunch' ? '🥗' : mealType === 'Dinner' ? '🍽️' : '🍎';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[350px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <span className="text-xl">{emoji}</span> Add {mealType}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-2">
          <div>
            <Label htmlFor="meal-name">Meal name</Label>
            <Input id="meal-name" placeholder="e.g. Grilled chicken salad" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <Label htmlFor="meal-cal">Calories (kcal)</Label>
            <Input id="meal-cal" type="number" placeholder="0" value={calories} onChange={e => setCalories(e.target.value)} />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label htmlFor="meal-protein" className="text-xs">Protein (g)</Label>
              <Input id="meal-protein" type="number" placeholder="0" value={protein} onChange={e => setProtein(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="meal-carbs" className="text-xs">Carbs (g)</Label>
              <Input id="meal-carbs" type="number" placeholder="0" value={carbs} onChange={e => setCarbs(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="meal-fat" className="text-xs">Fat (g)</Label>
              <Input id="meal-fat" type="number" placeholder="0" value={fat} onChange={e => setFat(e.target.value)} />
            </div>
          </div>
          <Button onClick={handleSave} disabled={saving} className="w-full">
            {saving ? 'Saving...' : 'Add Meal'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddMealDialog;
