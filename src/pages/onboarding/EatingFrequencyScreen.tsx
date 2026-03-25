import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

const options = [
  { value: '1_time', label: '1 time in a day' },
  { value: '2_times', label: '2 time in a day' },
  { value: '3_times', label: '3 time in a day' },
  { value: 'more_than_3', label: 'more then 3 time' },
];

const EatingFrequencyScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [selected, setSelected] = useState('');

  const handleNext = async () => {
    if (!selected) return;
    await updateProfile({ eating_frequency: selected as any });
    navigate('/onboarding/last-eat-time');
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
      <h1 className="text-xl font-semibold mt-6 mb-8">How many times do you eat in a day ?</h1>
      <div className="space-y-3 flex-1">
        {options.map(opt => (
          <button
            key={opt.value}
            onClick={() => setSelected(opt.value)}
            className={`option-card w-full text-left ${selected === opt.value ? 'option-card-selected' : ''}`}
          >
            <span className="flex-1 font-medium">{opt.label}</span>
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected === opt.value ? 'border-primary bg-primary' : 'border-muted-foreground'}`}>
              {selected === opt.value && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
            </div>
          </button>
        ))}
      </div>
      <button onClick={handleNext} className="btn-burn mt-6">Next</button>
    </div>
  );
};

export default EatingFrequencyScreen;
