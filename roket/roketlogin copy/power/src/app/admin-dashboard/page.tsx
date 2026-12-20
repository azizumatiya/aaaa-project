'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const AdminDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    const token = document.cookie
      .split('; ')
      .find((row) => row.startsWith('token='))
      ?.split('=')[1];

    if (!token) {
      router.push('/login');
      return;
    }

    try {
      const decodedUser = JSON.parse(atob(token.split('.')[1]));
      if (decodedUser.role !== 'admin') {
        // If not admin, redirect to their own dashboard or login
        router.push(`/${decodedUser.role}-dashboard`);
        return;
      }
      setUser(decodedUser);
    } catch (error) {
      console.error('Failed to decode token:', error);
      router.push('/login');
    }
  }, [router]);

  if (!user) {
    return <div>Loading or Redirecting...</div>;
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Admin Dashboard</h2>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-lg">Welcome, <span className="font-bold">{user.name}</span>!</p>
        <p className="text-gray-600">Email: {user.email}</p>
        <p className="text-gray-600">Role: {user.role}</p>
        <div className="mt-6">
          <h3 className="text-xl font-medium mb-2">Admin Controls</h3>
          <p>Here you can manage all users, view system statistics, and perform administrative tasks.</p>
          {/* Add more admin-specific content here */}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;