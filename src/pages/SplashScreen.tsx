import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '@/assets/burn-theory-logo.png';

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => navigate('/welcome'), 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="screen-container items-center justify-center bg-foreground">
      <img src={logo} alt="Burn Theory" width={180} height={180} className="animate-pulse" />
      <h1 className="text-3xl font-bold tracking-widest text-primary-foreground mt-4">BURN THEORY</h1>
      <p className="text-muted-foreground text-sm mt-1">Diet App</p>
    </div>
  );
};

export default SplashScreen;
