import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

const LastEatTimeScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [hours, setHours] = useState(17);
  const [minutes, setMinutes] = useState(0);

  const handleNext = async () => {
    const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:00`;
    await updateProfile({ last_eat_time: timeStr } as any);
    navigate('/onboarding/diet-pattern');
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
      <h1 className="text-xl font-semibold mt-6 mb-8">What time did you last eat ?</h1>
      
      <div className="flex-1 flex items-center justify-center">
        <div className="flex gap-4 items-center">
          <div className="flex flex-col items-center">
            {[hours - 2, hours - 1, hours, hours + 1, hours + 2].map((h, i) => {
              const displayH = ((h % 24) + 24) % 24;
              return (
                <button
                  key={i}
                  onClick={() => setHours(displayH)}
                  className={`py-2 px-6 text-xl font-medium transition-all ${
                    i === 2 ? 'text-primary text-2xl font-bold' : 'text-muted-foreground/50'
                  }`}
                >
                  {String(displayH).padStart(2, '0')}
                </button>
              );
            })}
          </div>
          <span className="text-3xl font-bold text-primary">:</span>
          <div className="flex flex-col items-center">
            {[minutes - 10, minutes - 5, minutes, minutes + 5, minutes + 10].map((m, i) => {
              const displayM = ((m % 60) + 60) % 60;
              return (
                <button
                  key={i}
                  onClick={() => setMinutes(displayM)}
                  className={`py-2 px-6 text-xl font-medium transition-all ${
                    i === 2 ? 'text-primary text-2xl font-bold' : 'text-muted-foreground/50'
                  }`}
                >
                  {String(displayM).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <button onClick={handleNext} className="btn-burn mt-6">Next</button>
    </div>
  );
};

export default LastEatTimeScreen;
