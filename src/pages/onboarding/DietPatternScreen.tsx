import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

const patterns = [
  { value: 'regular', label: 'Regular', desc: 'I enjoy everything', emoji: '🍽️' },
  { value: 'vegetarian', label: 'Vegetarian', desc: 'I avoid meat and fish', emoji: '🥬' },
  { value: 'pescatarian', label: 'Pescatarian', desc: 'I avoid meat but enjoy fish', emoji: '🐟' },
  { value: 'vegan', label: 'Vegan', desc: 'I avoid all animal product', emoji: '🌱' },
  { value: 'keto', label: 'Keto', desc: 'I follow a low-carb diet', emoji: '🥑' },
];

const DietPatternScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState('');

  const handleNext = async () => {
    if (!selected) return;
    await updateProfile({ diet_pattern: selected } as any);
    navigate('/onboarding/gender');
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
      <h1 className="text-xl font-semibold mt-6 mb-8">What is your daily eating pattern ?</h1>
      <div className="space-y-3 flex-1">
        {patterns.map(p => (
          <button
            key={p.value}
            onClick={() => setSelected(p.value)}
            className={`option-card w-full text-left ${selected === p.value ? 'option-card-selected' : ''}`}
          >
            <span className="text-2xl">{p.emoji}</span>
            <div className="flex-1">
              <p className="font-semibold text-foreground">{p.label}</p>
              <p className="text-xs text-muted-foreground">{p.desc}</p>
            </div>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === p.value ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
              {selected === p.value && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
            </div>
          </button>
        ))}
      </div>
      <button onClick={handleNext} className="btn-burn mt-6">Next</button>
    </div>
  );
};

export default DietPatternScreen;
