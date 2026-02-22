import { useState } from 'react';
import type { Idea, IdeaStatus, IdeaCategory } from '../types';
import { StatusBadge } from './StatusBadge';
import { CategoryBadge } from './CategoryBadge';
import { IdeaForm } from './IdeaForm';

const STATUS_OPTIONS: { value: IdeaStatus; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'submitted', label: 'Submitted' },
  { value: 'in_review', label: 'In Review' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'implemented', label: 'Implemented' },
];

interface Props {
  idea: Idea;
  currentUser: string;
  onVote: (id: string) => void;
  onUpdateStatus: (id: string, status: IdeaStatus) => void;
  onUpdate: (
    id: string,
    data: Partial<Pick<Idea, 'title' | 'description' | 'category' | 'tags' | 'status'>>
  ) => void;
  onDelete: (id: string) => void;
  onAddComment: (ideaId: string, content: string) => void;
  onClose: () => void;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(dateStr).toLocaleDateString();
}

export function IdeaDetail({
  idea,
  currentUser,
  onVote,
  onUpdateStatus,
  onUpdate,
  onDelete,
  onAddComment,
  onClose,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const hasVoted = idea.votedBy.includes(currentUser);
  const isAuthor = idea.author === currentUser;

  function handleSubmitComment(e: React.FormEvent) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(idea.id, commentText.trim());
    setCommentText('');
  }

  function handleUpdate(data: {
    title: string;
    description: string;
    category: IdeaCategory;
    tags: string[];
  }) {
    onUpdate(idea.id, data);
    setIsEditing(false);
  }

  function handleDelete() {
    onDelete(idea.id);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-semibold text-gray-900">Idea Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {isEditing ? (
            <IdeaForm
              idea={idea}
              onSubmit={handleUpdate}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <>
              {/* Title & meta */}
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-xl font-bold text-gray-900 leading-tight">{idea.title}</h3>
                  <button
                    onClick={() => onVote(idea.id)}
                    className={`flex flex-col items-center gap-0.5 min-w-[52px] py-2 px-3 rounded-xl border transition-all ${
                      hasVoted
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
                        : 'bg-gray-50 border-gray-200 text-gray-500 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-500'
                    }`}
                  >
                    <svg
                      className="w-4 h-4"
                      fill={hasVoted ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                    <span className="text-sm font-semibold">{idea.votes}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <StatusBadge status={idea.status} />
                  <CategoryBadge category={idea.category} />
                  {idea.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span>
                    by <span className="text-gray-700 font-medium">{idea.author}</span>
                    {isAuthor && <span className="ml-1 text-indigo-400">(you)</span>}
                  </span>
                  <span>Created {timeAgo(idea.createdAt)}</span>
                  {idea.updatedAt !== idea.createdAt && (
                    <span>Updated {timeAgo(idea.updatedAt)}</span>
                  )}
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Description</h4>
                <p className="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">
                  {idea.description}
                </p>
              </div>

              {/* Status management */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-2">Update Status</h4>
                <div className="flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => onUpdateStatus(idea.id, opt.value)}
                      className={`px-3 py-1.5 text-xs rounded-lg border transition-all ${
                        idea.status === opt.value
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Author actions */}
              {isAuthor && (
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg hover:border-indigo-300 hover:text-indigo-600 transition-all"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                  </button>
                  {!showDeleteConfirm ? (
                    <button
                      onClick={() => setShowDeleteConfirm(true)}
                      className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition-all"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-red-600">Are you sure?</span>
                      <button
                        onClick={handleDelete}
                        className="px-3 py-1.5 text-xs text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        Yes, delete
                      </button>
                      <button
                        onClick={() => setShowDeleteConfirm(false)}
                        className="px-3 py-1.5 text-xs text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Comments */}
              <div>
                <h4 className="text-sm font-semibold text-gray-700 mb-3">
                  Comments ({idea.comments.length})
                </h4>
                <div className="space-y-3 mb-4">
                  {idea.comments.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">No comments yet. Be the first!</p>
                  ) : (
                    idea.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0 text-xs font-semibold text-indigo-600">
                          {comment.author[0].toUpperCase()}
                        </div>
                        <div className="flex-1 bg-gray-50 rounded-xl px-3 py-2">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-xs font-semibold text-gray-700">
                              {comment.author}
                              {comment.author === currentUser && (
                                <span className="ml-1 text-indigo-400 font-normal">(you)</span>
                              )}
                            </span>
                            <span className="text-xs text-gray-400">{timeAgo(comment.createdAt)}</span>
                          </div>
                          <p className="text-sm text-gray-600">{comment.content}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Comment form */}
                <form onSubmit={handleSubmitComment} className="flex gap-2">
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-xl hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Post
                  </button>
                </form>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
