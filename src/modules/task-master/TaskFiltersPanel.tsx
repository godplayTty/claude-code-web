import { useTranslation } from 'react-i18next';

import { PanelSelect } from '@/shared/ui/PanelSelect';
import type { TaskBoardSortField, TaskBoardSortOrder } from '@/shared/types';

type TaskFiltersPanelProps = {
  showFilters: boolean;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  priorityFilter: string;
  onPriorityFilterChange: (priority: string) => void;
  sortField: TaskBoardSortField;
  sortOrder: TaskBoardSortOrder;
  onSortConfigChange: (field: TaskBoardSortField, order: TaskBoardSortOrder) => void;
  statuses: string[];
  priorities: string[];
  filteredTaskCount: number;
  totalTaskCount: number;
  onClearFilters: () => void;
};

/** Rendered by TaskBoardToolbar as the expandable status/priority filter and sort panel. */
export default function TaskFiltersPanel({
  showFilters,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  sortField,
  sortOrder,
  onSortConfigChange,
  statuses,
  priorities,
  filteredTaskCount,
  totalTaskCount,
  onClearFilters,
}: TaskFiltersPanelProps) {
  const { t } = useTranslation('tasks');

  if (!showFilters) {
    return null;
  }

  return (
    <div className="space-y-4 rounded-lg bg-gray-50 p-4 dark:bg-gray-800">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('filters.status')}</label>
          <PanelSelect
            value={statusFilter}
            label={t('filters.status')}
            onValueChange={onStatusFilterChange}
            className="w-full"
            items={[
              { value: 'all', label: t('filters.allStatuses') },
              ...statuses.map(status => ({ value: status, label: t(`statuses.${status}`, status) })),
            ]}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('filters.priority')}</label>
          <PanelSelect
            value={priorityFilter}
            label={t('filters.priority')}
            onValueChange={onPriorityFilterChange}
            className="w-full"
            items={[
              { value: 'all', label: t('filters.allPriorities') },
              ...priorities.map(priority => ({ value: priority, label: t(`priorities.${priority}`, priority) })),
            ]}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">{t('filters.sortBy')}</label>
          <PanelSelect
            value={`${sortField}-${sortOrder}`}
            label={t('filters.sortBy')}
            onValueChange={choice => {
              const [field, order] = choice.split('-') as [TaskBoardSortField, TaskBoardSortOrder];
              onSortConfigChange(field, order);
            }}
            className="w-full"
            items={[
              { value: 'id-asc', label: t('sort.idAsc') },
              { value: 'id-desc', label: t('sort.idDesc') },
              { value: 'title-asc', label: t('sort.titleAsc') },
              { value: 'title-desc', label: t('sort.titleDesc') },
              { value: 'status-asc', label: t('sort.statusAsc') },
              { value: 'status-desc', label: t('sort.statusDesc') },
              { value: 'priority-asc', label: t('sort.priorityAsc') },
              { value: 'priority-desc', label: t('sort.priorityDesc') },
            ]}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          {t('filters.showing', { filtered: filteredTaskCount, total: totalTaskCount })}
        </div>
        <button onClick={onClearFilters} className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
          {t('filters.clearFilters')}
        </button>
      </div>
    </div>
  );
}
