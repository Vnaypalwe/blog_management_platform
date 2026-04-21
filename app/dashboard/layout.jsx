import { getServerSession } from 'next-auth';
import { authOptions } from '../api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function DashboardLayout({ children }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/auth/login'); 
  }

  return (
    <div className="container mx-auto p-4">
      <div>{children}</div>
    </div>
  );
}
