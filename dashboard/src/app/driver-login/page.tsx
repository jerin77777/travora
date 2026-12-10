import type { Metadata } from 'next';
import { DriverLogin } from '@/components/fleet/DriverLogin';

export const metadata: Metadata = {
  title: 'Driver Login | Travora Fleet Intelligence',
  description:
    'Sign in to the Travora Driver Portal using your registered phone number and password.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DriverLoginPage() {
  return <DriverLogin />;
}
