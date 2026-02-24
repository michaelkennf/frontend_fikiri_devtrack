'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Table } from '@/components/Table';
import { useTranslations } from '@/i18n';

interface Task {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: number;
  assignee?: { email: string };
  reviewer?: { email: string };
  deadline?: string;
}

const statusLabels: Record<string, string> = {
  Backlog: 'Backlog',
  InProgress: 'In Progress',
  Submitted: 'Submitted',
  UnderReview: 'Under Review',
  Approved: 'Approved',
  Rejected: 'Rejected',
  Completed: 'Completed',
};

export default function TasksPage() {
  const t = useTranslations('tasks');
  const tCommon = useTranslations('common');

  const { data, isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => api.get<{ data: Task[] }>('/tasks'),
  });

  const columns = [
    { key: 'title', header: t('title') },
    { key: 'description', header: t('description') },
    {
      key: 'status',
      header: t('status'),
      render: (task: Task) => (
        <span className={`px-2 py-1 rounded text-xs font-medium ${
          task.status === 'Completed' ? 'bg-green-100 text-green-800' :
          task.status === 'Rejected' ? 'bg-red-100 text-red-800' :
          task.status === 'Approved' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {statusLabels[task.status] || task.status}
        </span>
      ),
    },
    { key: 'priority', header: t('priority') },
    {
      key: 'assignee',
      header: t('assignee'),
      render: (task: Task) => task.assignee?.email || '-',
    },
    {
      key: 'deadline',
      header: t('deadline'),
      render: (task: Task) => task.deadline ? new Date(task.deadline).toLocaleDateString() : '-',
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">{t('title')}</h1>
        <Table
          data={data?.data || []}
          columns={columns}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
