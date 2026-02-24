'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { authService } from '@/services/auth.service';
import { useTranslations } from '@/i18n';
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function DashboardPage() {
  const t = useTranslations('dashboard');
  const tCommon = useTranslations('common');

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
          <p className="mt-4 text-gray-600">{tCommon('loading')}</p>
        </div>
      </div>
    );
  }

  const tasksByStatusData = dashboardData?.tasksByStatus
    ? Object.entries(dashboardData.tasksByStatus).map(([status, count]) => ({
        name: status,
        value: count,
      }))
    : [];

  const projectProgressData = dashboardData?.projectProgress || [];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('title')}</h1>
          {user && (
            <p className="text-gray-600">
              {t('welcome')}, {user.email}
            </p>
          )}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('totalProjects')}</h3>
            <p className="text-3xl font-bold text-primary-600">{dashboardData?.totalProjects || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('totalTeams')}</h3>
            <p className="text-3xl font-bold text-primary-600">{dashboardData?.totalTeams || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('totalTasks')}</h3>
            <p className="text-3xl font-bold text-primary-600">{dashboardData?.totalTasks || 0}</p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('lateTasks')}</h3>
            <p className="text-3xl font-bold text-red-600">{dashboardData?.lateTasks || 0}</p>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Tasks by Status Pie Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">{t('tasksByStatus')}</h3>
            {tasksByStatusData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={tasksByStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {tasksByStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-8">{tCommon('noData')}</p>
            )}
          </div>

          {/* Project Progress Bar Chart */}
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">{t('projectProgress')}</h3>
            {projectProgressData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectProgressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="progress" fill="#0ea5e9" name="Progress %" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-8">{tCommon('noData')}</p>
            )}
          </div>
        </div>

        {/* Additional Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('rejectionRate')}</h3>
            <p className="text-3xl font-bold text-orange-600">
              {dashboardData?.rejectionRate?.toFixed(1) || 0}%
            </p>
          </div>
          <div className="card">
            <h3 className="text-sm font-medium text-gray-500 mb-2">{t('averageValidationTime')}</h3>
            <p className="text-3xl font-bold text-blue-600">
              {dashboardData?.averageValidationTime?.toFixed(1) || 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
