import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const HeightWeightScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  const handleNext = async () => {
    if (!height || !weight) { toast.error('Please fill both fields'); return; }
    try {
      await updateProfile({
        height_cm: parseFloat(height),
        weight_kg: parseFloat(weight),
        onboarding_completed: true,
      });
      navigate('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'Failed to save profile');
    }
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
      <h1 className="text-xl font-semibold mt-6 mb-8">What is your height and weight ?</h1>
      <div className="space-y-6 flex-1">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Height :-</label>
          <input
            className="w-full mt-2 p-3 rounded-lg border border-input bg-accent text-foreground text-center"
            value={height}
            onChange={e => setHeight(e.target.value)}
            placeholder="Enter here"
            type="number"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Weight :-</label>
          <input
            className="w-full mt-2 p-3 rounded-lg border border-input bg-accent text-foreground text-center"
            value={weight}
            onChange={e => setWeight(e.target.value)}
            placeholder="Enter here"
            type="number"
          />
        </div>
      </div>
      <button onClick={handleNext} className="btn-burn mt-6">Next</button>
    </div>
  );
};

export default HeightWeightScreen;
