import type { IdeaCategory } from '../types';

const CATEGORY_CONFIG: Record<IdeaCategory, { label: string; className: string }> = {
  product: { label: 'Product', className: 'bg-indigo-100 text-indigo-700' },
  engineering: { label: 'Engineering', className: 'bg-cyan-100 text-cyan-700' },
  design: { label: 'Design', className: 'bg-pink-100 text-pink-700' },
  marketing: { label: 'Marketing', className: 'bg-orange-100 text-orange-700' },
  operations: { label: 'Operations', className: 'bg-teal-100 text-teal-700' },
  other: { label: 'Other', className: 'bg-gray-100 text-gray-600' },
};

interface Props {
  category: IdeaCategory;
}

export function CategoryBadge({ category }: Props) {
  const { label, className } = CATEGORY_CONFIG[category];
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {label}
    </span>
  );
}
