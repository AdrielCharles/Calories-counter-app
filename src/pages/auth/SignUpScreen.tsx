import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const SignUpScreen = () => {
  const navigate = useNavigate();
  const { signUp, signIn } = useAuth();
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleSubmit = async () => {
    if (!isLogin && form.password !== form.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await signIn(form.email, form.password);
        if (error) throw error;
        navigate('/');
      } else {
        if (!agreed) { toast.error('Please agree to terms'); setLoading(false); return; }
        const { error } = await signUp(form.email, form.password, form.fullName);
        if (error) throw error;
        toast.success('Account created! Please check your email.');
        navigate('/onboarding/eating-frequency');
      }
    } catch (err: any) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="screen-container p-6">
      <button onClick={() => navigate(-1)} className="mb-4">
        <ArrowLeft className="w-6 h-6 text-foreground" />
      </button>
      <h1 className="text-2xl font-semibold text-center mb-8">{isLogin ? 'Sign in' : 'Sign up'}</h1>

      <div className="space-y-4 flex-1">
        {!isLogin && (
          <div>
            <label className="text-sm font-medium text-muted-foreground">Full name</label>
            <input
              className="w-full mt-1 p-3 rounded-lg border border-input bg-background text-foreground"
              value={form.fullName}
              onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
              placeholder="Enter your name"
            />
          </div>
        )}
        <div>
          <label className="text-sm font-medium text-muted-foreground">Email or Phone</label>
          <input
            className="w-full mt-1 p-3 rounded-lg border border-input bg-background text-foreground"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            placeholder="Enter email"
            type="email"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Password</label>
          <input
            className="w-full mt-1 p-3 rounded-lg border border-input bg-background text-foreground"
            value={form.password}
            onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
            placeholder="Enter password"
            type="password"
          />
        </div>
        {!isLogin && (
          <div>
            <label className="text-sm font-medium text-muted-foreground">Confirm password</label>
            <input
              className="w-full mt-1 p-3 rounded-lg border border-input bg-background text-foreground"
              value={form.confirmPassword}
              onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
              placeholder="Confirm password"
              type="password"
            />
          </div>
        )}

        {!isLogin && (
          <label className="flex items-start gap-2 text-xs text-muted-foreground">
            <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} className="mt-0.5 accent-primary" />
            <span>I agree to your <span className="text-primary underline">privacy policy</span> and <span className="text-primary underline">terms & conditions</span></span>
          </label>
        )}
      </div>

      <div className="mt-8 space-y-4">
        <button onClick={handleSubmit} disabled={loading} className="btn-burn disabled:opacity-50">
          {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Next'}
        </button>
        <p className="text-center text-sm text-muted-foreground">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-semibold">
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUpScreen;
