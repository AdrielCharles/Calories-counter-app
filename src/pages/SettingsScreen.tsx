import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import BottomNav from '@/components/BottomNav';
import { User, CreditCard, Sliders, Bell, HelpCircle, MessageSquare, Star, FileText, LogOut } from 'lucide-react';

const menuItems = [
  { section: 'Accounts', items: [
    { icon: User, label: 'Edit profile', desc: 'Manage your settings and account', path: '/settings/edit-profile' },
    { icon: CreditCard, label: 'Membership', desc: 'Manage your credit card and billing information' },
  ]},
  { section: 'Application', items: [
    { icon: Sliders, label: 'Personalize', desc: 'Set your style and account preferences' },
    { icon: Bell, label: 'Notification', desc: 'Select the type of notification you want to receive' },
  ]},
  { section: 'Help & Feedback', items: [
    { icon: HelpCircle, label: 'Get support', desc: 'Contact our support care for app relate assistance' },
    { icon: Star, label: 'Give us your rating', desc: 'Share your feedback to improve your app experience' },
    { icon: FileText, label: 'Terms & Conditions', desc: 'Read the clause and terms of service' },
  ]},
];

const SettingsScreen = () => {
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="screen-container">
      <div className="flex-1 overflow-y-auto pb-20 p-6">
        <h1 className="text-xl font-semibold mb-6">Settings</h1>
        {menuItems.map(section => (
          <div key={section.section} className="mb-6">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">{section.section}</p>
            <div className="space-y-1">
              {section.items.map(item => (
                <button
                  key={item.label}
                  onClick={() => item.path && navigate(item.path)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-card transition-colors text-left"
                >
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
        <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold">
          <LogOut className="w-5 h-5" /> Log out
        </button>
      </div>
      <BottomNav />
    </div>
  );
};

export default SettingsScreen;
