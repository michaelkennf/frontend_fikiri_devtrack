'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Table } from '@/components/Table';
import { useTranslations } from '@/i18n';

interface Team {
  id: string;
  name: string;
  project: { name: string };
  members: Array<{ user: { email: string } }>;
}

export default function TeamsPage() {
  const t = useTranslations('teams');
  const tCommon = useTranslations('common');

  const { data, isLoading } = useQuery({
    queryKey: ['teams'],
    queryFn: () => api.get<{ data: Team[] }>('/teams'),
  });

  const columns = [
    { key: 'name', header: t('name') },
    {
      key: 'project',
      header: t('project'),
      render: (team: Team) => team.project?.name || '-',
    },
    {
      key: 'members',
      header: t('members'),
      render: (team: Team) => team.members?.length || 0,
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
