import type { Metadata } from 'next';
import { DashboardClient } from '@/components/fleet/DashboardClient';

export const metadata: Metadata = {
  title: 'Fleet Operations Dashboard | Travora Fleet Intelligence',
  description:
    'Sign in to manage your vehicles, chauffeurs, live GPS telemetry, scheduled tours, fuel expenses, and operational reports.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DashboardPage() {
  return <DashboardClient />;
}
