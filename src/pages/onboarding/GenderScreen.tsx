import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

const GenderScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState('');

  const handleNext = async () => {
    if (!selected) return;
    await updateProfile({ gender: selected as any });
    navigate('/onboarding/height-weight');
  };

  return (
    <div className="screen-container p-6 text-center flex flex-col min-h-screen">
      <button onClick={() => navigate(-1)} className="self-start"><ArrowLeft className="w-6 h-6" /></button>
      <div className="flex-1 flex flex-col items-center justify-center">
        <h1 className="text-xl font-semibold mb-8">What is your Gender ?</h1>
        <div className="flex gap-4 pt-4 w-full">
          {[
            { value: 'male', label: 'Male', icon: '♂' },
            { value: 'female', label: 'Female', icon: '♀' },
          ].map(g => (
            <button
              key={g.value}
              onClick={() => setSelected(g.value)}
              className={`flex-1 flex flex-col items-center justify-center gap-3 rounded-2xl border-2 p-5 transition-all ${
                selected === g.value
                  ? 'border-primary bg-accent'
                  : 'border-border bg-card'
              }`}
            >
              <span className={`text-4xl ${selected === g.value ? 'text-primary' : 'text-muted-foreground'}`}>{g.icon}</span>
              <span className="font-semibold">{g.label}</span>
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${selected === g.value ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
                {selected === g.value && <span className="text-primary-foreground text-xs">✓</span>}
              </div>
            </button>
          ))}
        </div>
      </div>
      <button onClick={handleNext} className="btn-burn mb-6">Next</button>
    </div>
  );
};

export default GenderScreen;
