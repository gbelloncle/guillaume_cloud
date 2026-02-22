import type { Idea } from '../types';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';

interface Props {
  idea: Idea;
  currentUser: string;
  onVote: (id: string) => void;
  onClick: (idea: Idea) => void;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

export function IdeaCard({ idea, currentUser, onVote, onClick }: Props) {
  const hasVoted = idea.votedBy.includes(currentUser);

  function handleVote(e: React.MouseEvent) {
    e.stopPropagation();
    onVote(idea.id);
  }

  return (
    <div
      onClick={() => onClick(idea)}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group"
    >
      <div className="flex items-start gap-4">
        {/* Vote button */}
        <button
          onClick={handleVote}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] py-1.5 px-2 rounded-lg border transition-all ${
            hasVoted
              ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
              : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-500'
          }`}
          title={hasVoted ? 'Remove vote' : 'Vote for this idea'}
        >
          <svg
            className={`w-4 h-4 transition-transform ${hasVoted ? 'text-indigo-600' : ''}`}
            fill={hasVoted ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
          <span className="text-xs font-semibold">{idea.votes}</span>
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-700 transition-colors line-clamp-2">
              {idea.title}
            </h3>
          </div>

          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{idea.description}</p>

          <div className="flex flex-wrap items-center gap-2 mb-3">
            <StatusBadge status={idea.status} />
            <CategoryBadge category={idea.category} />
            {idea.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
            {idea.tags.length > 3 && (
              <span className="text-xs text-gray-400">+{idea.tags.length - 3} more</span>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-gray-400">
            <span>
              by <span className="text-gray-600 font-medium">{idea.author}</span>
              {idea.author === currentUser && (
                <span className="ml-1 text-indigo-400">(you)</span>
              )}
            </span>
            <div className="flex items-center gap-3">
              {idea.comments.length > 0 && (
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                  {idea.comments.length}
                </span>
              )}
              <span>{timeAgo(idea.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
