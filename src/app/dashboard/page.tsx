'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { authService } from '@/services/auth.service';

export default function DashboardPage() {
  const { data: user } = useQuery({
    queryKey: ['me'],
    queryFn: () => authService.getMe(),
  });

  const { data: dashboardData, isLoading } = useQuery({
    queryKey: ['dashboard'],
    queryFn: () => api.get('/dashboard'),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        
        {user && (
          <div className="mb-6">
            <p className="text-gray-600">Welcome, {user.email}</p>
            <p className="text-sm text-gray-500">Role: {user.role}</p>
          </div>
        )}

        {dashboardData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Projects</h3>
              <p className="text-3xl font-bold text-primary-600">{dashboardData.totalProjects || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Teams</h3>
              <p className="text-3xl font-bold text-primary-600">{dashboardData.totalTeams || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Total Tasks</h3>
              <p className="text-3xl font-bold text-primary-600">{dashboardData.totalTasks || 0}</p>
            </div>
            <div className="card">
              <h3 className="text-sm font-medium text-gray-500 mb-2">Late Tasks</h3>
              <p className="text-3xl font-bold text-red-600">{dashboardData.lateTasks || 0}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
