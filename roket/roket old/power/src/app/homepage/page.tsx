import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HomepageInteractive from './components/HomepageInteractive';


export const metadata: Metadata = {
  title: 'Homepage - ServiceHub Pro',
  description: 'Find verified local service providers for home repairs, cleaning, landscaping, and more. Connect with trusted professionals in your area with guaranteed quality service.',
};

export default function Homepage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HomepageInteractive />
    </main>
  );
}