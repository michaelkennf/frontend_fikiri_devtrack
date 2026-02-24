'use client';

import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Table } from '@/components/Table';
import { useTranslations } from '@/i18n';

interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId: string;
  user: { email: string };
  createdAt: string;
}

export default function AuditPage() {
  const tCommon = useTranslations('common');

  const { data, isLoading } = useQuery({
    queryKey: ['audit'],
    queryFn: () => api.get<{ data: AuditLog[] }>('/audit'),
  });

  const columns = [
    { key: 'action', header: 'Action' },
    { key: 'entity', header: 'Entity' },
    { key: 'entityId', header: 'Entity ID' },
    {
      key: 'user',
      header: 'User',
      render: (log: AuditLog) => log.user?.email || '-',
    },
    {
      key: 'createdAt',
      header: 'Date',
      render: (log: AuditLog) => new Date(log.createdAt).toLocaleString(),
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">{tCommon('audit')}</h1>
        <Table
          data={data?.data || []}
          columns={columns}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
