import { useNavigate } from 'react-router-dom';
import food1 from '@/assets/food-1.jpg';
import food2 from '@/assets/food-2.jpg';
import food3 from '@/assets/food-3.jpg';
import food4 from '@/assets/food-4.jpg';
import food5 from '@/assets/food-5.jpg';
import food6 from '@/assets/food-6.jpg';

const WelcomeScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-container">
      <div className="flex-1 relative overflow-hidden">
        <div className="grid grid-cols-2 grid-rows-3 w-full h-full">
          <img src={food1} alt="Banana blueberry toast" className="w-full h-full object-cover" />
          <img src={food2} alt="Avocado toast with eggs" className="w-full h-full object-cover" />
          <img src={food6} alt="Pancakes with berries" className="w-full h-full object-cover" />
          <img src={food5} alt="Scrambled eggs with blueberries" className="w-full h-full object-cover" />
          <img src={food4} alt="Smoothie bowl" className="w-full h-full object-cover" />
          <img src={food3} alt="Water bottle" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 text-center">
          <h2 className="text-4xl font-bold tracking-wider text-primary-foreground mb-8">EAT HEALTHY</h2>
          <button onClick={() => navigate('/auth/signup')} className="btn-burn mb-3">
            Sign in with email / number
          </button>
          <button onClick={() => navigate('/auth/signup')} className="w-full flex items-center justify-center gap-2 py-3 rounded-lg border border-primary-foreground/30 text-primary-foreground font-medium">
            <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/><path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Sign in with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
