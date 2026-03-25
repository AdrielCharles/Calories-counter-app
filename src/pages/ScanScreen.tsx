import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import BottomNav from '@/components/BottomNav';
import { Camera, Image } from 'lucide-react';
import { toast } from 'sonner';
import buddhaBowl from '@/assets/buddha-bowl.jpg';

const ScanScreen = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showPreview, setShowPreview] = useState(false);
  const [logging, setLogging] = useState(false);

  const handleLogMeal = async () => {
    if (!user || logging) return;
    setLogging(true);
    const { data, error } = await supabase.from('meals').insert({
      user_id: user.id,
      name: 'Buddha bowl',
      meal_type: 'lunch',
      calories: 420,
      protein_g: 15,
      carbs_g: 45,
      fat_g: 12,
      description: 'A wholesome bowl packed with quinoa, roasted chickpeas, fresh vegetables, and creamy tahini dressing. Perfect for a nutritious lunch.',
      ingredients: ['Quinoa', 'Chickpeas', 'Avocado', 'Cherry Tomatoes', 'Cucumber', 'Red Cabbage', 'Tahini Dressing'],
    }).select().single();

    if (error) {
      toast.error('Failed to log meal');
      setLogging(false);
    } else {
      toast.success('Meal logged!');
      navigate(`/meal/${data.id}`);
    }
  };

  return (
    <div className="screen-container">
      <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
        {!showPreview ? (
          <>
            <div className="w-64 h-64 rounded-3xl bg-card border-2 border-dashed border-border flex items-center justify-center mb-8">
              <Camera className="w-16 h-16 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground text-sm mb-6">Take a photo or upload an image of your meal</p>
            <div className="flex gap-4">
              <button onClick={() => setShowPreview(true)} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border">
                <Camera className="w-5 h-5" /> Camera
              </button>
              <button onClick={() => setShowPreview(true)} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-card border border-border">
                <Image className="w-5 h-5" /> Gallery
              </button>
            </div>
          </>
        ) : (
          <div className="w-full">
            <img src={buddhaBowl} alt="Buddha bowl" className="w-full h-64 object-cover rounded-2xl mb-4" loading="lazy" width={512} height={512} />
            <h2 className="text-lg font-semibold">Buddha bowl</h2>
            <p className="text-sm text-muted-foreground mb-4">300-420 cal · Low Calories</p>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="bg-card rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Protein</p>
                <p className="font-semibold text-sm">12-15g</p>
              </div>
              <div className="bg-card rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Carbs</p>
                <p className="font-semibold text-sm">35-45g</p>
              </div>
              <div className="bg-card rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Total Fat</p>
                <p className="font-semibold text-sm">10-15g</p>
              </div>
            </div>
            <button onClick={handleLogMeal} disabled={logging} className="btn-burn">
              {logging ? 'Logging...' : 'Log this meal'}
            </button>
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
};

export default ScanScreen;
