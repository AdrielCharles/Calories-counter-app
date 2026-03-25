import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const EditProfileScreen = () => {
  const navigate = useNavigate();
  const { profile, user, updateProfile } = useAuth();
  const [form, setForm] = useState({ full_name: '', phone: '' });

  useEffect(() => {
    if (profile) {
      setForm({ full_name: profile.full_name || '', phone: profile.phone || '' });
    }
  }, [profile]);

  const handleSave = async () => {
    await updateProfile(form as any);
    toast.success('Profile updated!');
    navigate(-1);
  };

  return (
    <div className="screen-container p-6">
      <div className="flex items-center gap-3 mb-8">
        <button onClick={() => navigate(-1)}><ArrowLeft className="w-6 h-6" /></button>
        <h1 className="text-xl font-semibold">Edit Profile</h1>
      </div>

      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-4">Personal Details</p>

      <div className="space-y-4 flex-1">
        <div>
          <label className="text-sm font-medium text-muted-foreground">Full Name</label>
          <input
            className="w-full mt-1 p-3 rounded-lg border border-input bg-card text-foreground"
            value={form.full_name}
            onChange={e => setForm(f => ({ ...f, full_name: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Email</label>
          <input
            className="w-full mt-1 p-3 rounded-lg border border-input bg-card text-foreground opacity-50"
            value={user?.email || ''}
            disabled
          />
        </div>
        <div>
          <label className="text-sm font-medium text-muted-foreground">Phone Number</label>
          <input
            className="w-full mt-1 p-3 rounded-lg border border-input bg-card text-foreground"
            value={form.phone}
            onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            placeholder="Enter phone number"
          />
        </div>
      </div>

      <button onClick={handleSave} className="btn-burn mt-8">Save Changes</button>
      <button className="w-full mt-3 py-3 rounded-lg border border-destructive text-destructive font-medium text-sm">
        Delete Account
      </button>
    </div>
  );
};

export default EditProfileScreen;
