import { Users } from '@/components/users/Users';
import AppProviders from '@/providers/app-providers';

export default function HomePage() {
  return (
    <AppProviders>
      {/* <MuiMode /> */}
      <Users />
    </AppProviders>
  );
}
