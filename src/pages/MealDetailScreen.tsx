import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';
import buddhaBowl from '@/assets/buddha-bowl.jpg';

interface MealData {
  id: string;
  name: string;
  image_url: string | null;
  calories: number | null;
  protein_g: number | null;
  carbs_g: number | null;
  fat_g: number | null;
  description: string | null;
  ingredients: string[] | null;
  meal_type: string;
  logged_at: string;
}

const MealDetailScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [meal, setMeal] = useState<MealData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !id) return;
    supabase
      .from('meals')
      .select('*')
      .eq('id', id)
      .eq('user_id', user.id)
      .single()
      .then(({ data, error }) => {
        if (error) {
          toast.error('Meal not found');
          navigate(-1);
        } else {
          setMeal(data as MealData);
        }
        setLoading(false);
      });
  }, [id, user]);

  if (loading) {
    return (
      <div className="screen-container items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!meal) return null;

  return (
    <div className="screen-container">
      <div className="flex-1 overflow-y-auto">
        {/* Header image */}
        <div className="relative">
          <img
            src={meal.image_url || buddhaBowl}
            alt={meal.name}
            className="w-full h-72 object-cover"
            loading="lazy"
            width={512}
            height={512}
          />
          <button
            onClick={() => navigate(-1)}
            className="absolute top-6 left-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent" />
        </div>

        <div className="p-6 -mt-4 relative">
          {/* Title */}
          <h1 className="text-2xl font-bold mb-1">{meal.name}</h1>
          <p className="text-sm text-muted-foreground mb-5">
            {meal.calories ? `${meal.calories} cal` : 'Unknown'} · Low Calories
          </p>

          {/* Macros */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <p className="text-xs text-muted-foreground">Protein</p>
              <p className="font-semibold text-sm">{meal.protein_g ?? 0}g</p>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <p className="text-xs text-muted-foreground">Carbs</p>
              <p className="font-semibold text-sm">{meal.carbs_g ?? 0}g</p>
            </div>
            <div className="bg-card rounded-xl p-3 text-center border border-border">
              <p className="text-xs text-muted-foreground">Total Fat</p>
              <p className="font-semibold text-sm">{meal.fat_g ?? 0}g</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Description</h3>
            <div className="bg-card rounded-xl p-4 border border-border">
              <p className="text-sm text-muted-foreground">
                {meal.description || 'A nutritious and balanced meal to support your health goals.'}
              </p>
            </div>
          </div>

          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Ingredients</h3>
            <div className="bg-card rounded-xl p-4 border border-border">
              {meal.ingredients && meal.ingredients.length > 0 ? (
                <ul className="space-y-1">
                  {meal.ingredients.map((ing, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {ing}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No ingredients listed</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealDetailScreen;
