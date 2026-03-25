import { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';

const ITEM_HEIGHT = 44;
const VISIBLE_COUNT = 5;
const HALF = Math.floor(VISIBLE_COUNT / 2);

const hours = Array.from({ length: 24 }, (_, i) => i);
const minuteValues = Array.from({ length: 12 }, (_, i) => i * 5);

interface WheelColumnProps {
  items: number[];
  selected: number;
  onChange: (val: number) => void;
  pad?: number;
}

const WheelColumn = ({ items, selected, onChange, pad = 2 }: WheelColumnProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<ReturnType<typeof setTimeout>>();
  const isUserScroll = useRef(true);

  const selectedIndex = items.indexOf(selected);

  // Scroll to selected on mount / when selected changes programmatically
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    isUserScroll.current = false;
    el.scrollTo({ top: selectedIndex * ITEM_HEIGHT, behavior: 'smooth' });
    const t = setTimeout(() => { isUserScroll.current = true; }, 300);
    return () => clearTimeout(t);
  }, [selectedIndex]);

  const handleScroll = useCallback(() => {
    if (!isUserScroll.current) return;
    const el = containerRef.current;
    if (!el) return;
    clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      const idx = Math.round(el.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(idx, items.length - 1));
      isUserScroll.current = false;
      el.scrollTo({ top: clamped * ITEM_HEIGHT, behavior: 'smooth' });
      onChange(items[clamped]);
      setTimeout(() => { isUserScroll.current = true; }, 300);
    }, 80);
  }, [items, onChange]);

  return (
    <div className="relative" style={{ height: ITEM_HEIGHT * VISIBLE_COUNT }}>
      {/* Selection highlight */}
      <div
        className="absolute left-0 right-0 rounded-lg bg-accent/80 border-y border-border pointer-events-none z-0"
        style={{ top: HALF * ITEM_HEIGHT, height: ITEM_HEIGHT }}
      />
      {/* Gradient masks */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none" />
      {/* Scrollable area */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-y-auto scrollbar-hide relative z-[1] snap-y snap-mandatory"
        style={{
          scrollSnapType: 'y mandatory',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {/* Top padding */}
        <div style={{ height: HALF * ITEM_HEIGHT }} />
        {items.map((val) => {
          const isSelected = val === selected;
          return (
            <div
              key={val}
              className="snap-center flex items-center justify-center select-none transition-all duration-150"
              style={{ height: ITEM_HEIGHT }}
            >
              <span
                className={`text-xl font-semibold transition-all duration-150 ${
                  isSelected ? 'text-foreground scale-110' : 'text-muted-foreground/40 scale-90'
                }`}
              >
                {String(val).padStart(pad, '0')}
              </span>
            </div>
          );
        })}
        {/* Bottom padding */}
        <div style={{ height: HALF * ITEM_HEIGHT }} />
      </div>
    </div>
  );
};

const LastEatTimeScreen = () => {
  const navigate = useNavigate();
  const { updateProfile } = useAuth();
  const [selectedHour, setSelectedHour] = useState(17);
  const [selectedMinute, setSelectedMinute] = useState(0);

  const handleNext = async () => {
    const timeStr = `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')}:00`;
    await updateProfile({ last_eat_time: timeStr });
    navigate('/onboarding/diet-pattern');
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
      <h1 className="text-xl font-semibold mt-6 mb-8">What time did you last eat ?</h1>

      <div className="flex-1 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <div className="w-20">
            <WheelColumn items={hours} selected={selectedHour} onChange={setSelectedHour} />
          </div>
          <span className="text-2xl font-bold text-foreground mb-1">:</span>
          <div className="w-20">
            <WheelColumn items={minuteValues} selected={selectedMinute} onChange={setSelectedMinute} />
          </div>
        </div>
      </div>

      <button onClick={handleNext} className="btn-burn mt-6">Next</button>
    </div>
  );
};

export default LastEatTimeScreen;
