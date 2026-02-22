import type { IdeaStatus } from '../types';

const STATUS_CONFIG: Record<IdeaStatus, { label: string; className: string }> = {
  draft: { label: 'Draft', className: 'bg-gray-100 text-gray-700' },
  submitted: { label: 'Submitted', className: 'bg-blue-100 text-blue-700' },
  in_review: { label: 'In Review', className: 'bg-yellow-100 text-yellow-700' },
  approved: { label: 'Approved', className: 'bg-green-100 text-green-700' },
  rejected: { label: 'Rejected', className: 'bg-red-100 text-red-700' },
  implemented: { label: 'Implemented', className: 'bg-purple-100 text-purple-700' },
};

interface Props {
  status: IdeaStatus;
}

export function StatusBadge({ status }: Props) {
  const { label, className } = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
