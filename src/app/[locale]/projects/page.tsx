'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { Table } from '@/components/Table';
import { Modal } from '@/components/Modal';
import { FormInput } from '@/components/forms/FormInput';
import { FormTextarea } from '@/components/forms/FormTextarea';
import { FormSelect } from '@/components/forms/FormSelect';
import { useTranslations } from '@/i18n';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus } from 'lucide-react';

const projectSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  description: z.string().optional(),
  status: z.string().min(1, 'Status is required'),
});

type ProjectFormData = z.infer<typeof projectSchema>;

interface Project {
  id: string;
  name: string;
  description?: string;
  status: string;
  createdAt: string;
}

export default function ProjectsPage() {
  const t = useTranslations('projects');
  const tCommon = useTranslations('common');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: () => api.get<{ data: Project[] }>('/projects'),
  });

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
  });

  const createMutation = useMutation({
    mutationFn: (data: ProjectFormData) => api.post('/projects', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setIsModalOpen(false);
      reset();
    },
  });

  const onSubmit = (data: ProjectFormData) => {
    createMutation.mutate(data);
  };

  const columns = [
    { key: 'name', header: t('name') },
    { key: 'description', header: t('description') },
    { key: 'status', header: t('status') },
    {
      key: 'createdAt',
      header: t('createdAt'),
      render: (project: Project) => new Date(project.createdAt).toLocaleDateString(),
    },
  ];

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">{t('title')}</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="btn btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            {t('createProject')}
          </button>
        </div>

        <Table
          data={data?.data || []}
          columns={columns}
          isLoading={isLoading}
        />

        <Modal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            reset();
          }}
          title={t('createProject')}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              label={t('name')}
              {...register('name')}
              error={errors.name?.message}
            />
            <FormTextarea
              label={t('description')}
              {...register('description')}
              error={errors.description?.message}
              rows={4}
            />
            <FormSelect
              label={t('status')}
              {...register('status')}
              error={errors.status?.message}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' },
                { value: 'archived', label: 'Archived' },
              ]}
            />
            <div className="flex gap-4 pt-4">
              <button type="submit" className="btn btn-primary flex-1">
                {tCommon('save')}
              </button>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="btn btn-secondary flex-1"
              >
                {tCommon('cancel')}
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
