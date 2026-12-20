import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import AdminDashboardInteractive from './components/AdminDashboardInteractive';

export const metadata: Metadata = {
  title: 'Admin Dashboard - ServiceHub Pro',
  description: 'Comprehensive management system for verification, moderation, analytics, and platform optimization with provider verification tools and dispute resolution.',
};

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <AdminDashboardInteractive />
    </div>
  );
}