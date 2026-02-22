import type { Idea } from '../types';

interface Props {
  ideas: Idea[];
}

export function StatsBar({ ideas }: Props) {
  const totalVotes = ideas.reduce((sum, idea) => sum + idea.votes, 0);
  const implemented = ideas.filter((i) => i.status === 'implemented').length;
  const approved = ideas.filter((i) => i.status === 'approved').length;
  const inReview = ideas.filter((i) => i.status === 'in_review').length;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      <Stat label="Total Ideas" value={ideas.length} color="indigo" />
      <Stat label="Total Votes" value={totalVotes} color="blue" />
      <Stat label="Approved" value={approved + implemented} color="green" />
      <Stat label="In Review" value={inReview} color="yellow" />
    </div>
  );
}

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  const colors: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-700',
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    yellow: 'bg-yellow-50 text-yellow-700',
  };
  return (
    <div className={`rounded-xl p-4 ${colors[color]}`}>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs font-medium mt-0.5 opacity-80">{label}</p>
    </div>
  );
}
