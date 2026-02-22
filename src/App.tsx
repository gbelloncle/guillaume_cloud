import { useState, useMemo } from 'react';
import type { Idea, Filters, IdeaCategory } from './types';
import { useIdeas } from './hooks/useIdeas';
import { IdeaCard } from './components/IdeaCard';
import { IdeaDetail } from './components/IdeaDetail';
import { IdeaForm } from './components/IdeaForm';
import { FilterBar } from './components/FilterBar';
import { StatsBar } from './components/StatsBar';

const DEFAULT_FILTERS: Filters = {
  search: '',
  status: 'all',
  category: 'all',
  sortField: 'createdAt',
  sortOrder: 'desc',
};

export default function App() {
  const { ideas, currentUser, addIdea, updateIdea, deleteIdea, voteIdea, updateStatus, addComment } =
    useIdeas();

  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [showNewForm, setShowNewForm] = useState(false);

  const filteredIdeas = useMemo(() => {
    let result = [...ideas];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (idea) =>
          idea.title.toLowerCase().includes(q) ||
          idea.description.toLowerCase().includes(q) ||
          idea.tags.some((t) => t.includes(q)) ||
          idea.author.toLowerCase().includes(q)
      );
    }

    if (filters.status !== 'all') {
      result = result.filter((idea) => idea.status === filters.status);
    }

    if (filters.category !== 'all') {
      result = result.filter((idea) => idea.category === filters.category);
    }

    result.sort((a, b) => {
      let cmp = 0;
      if (filters.sortField === 'votes') {
        cmp = a.votes - b.votes;
      } else if (filters.sortField === 'title') {
        cmp = a.title.localeCompare(b.title);
      } else {
        cmp = new Date(a[filters.sortField]).getTime() - new Date(b[filters.sortField]).getTime();
      }
      return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [ideas, filters]);

  function handleNewIdea(data: {
    title: string;
    description: string;
    category: IdeaCategory;
    tags: string[];
  }) {
    addIdea(data);
    setShowNewForm(false);
  }

  function handleSelectIdea(idea: Idea) {
    // Re-fetch from ideas array to get latest state
    const current = ideas.find((i) => i.id === idea.id);
    if (current) setSelectedIdea(current);
  }

  // Keep selectedIdea in sync with latest ideas state
  const currentSelectedIdea = selectedIdea
    ? ideas.find((i) => i.id === selectedIdea.id) ?? null
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-gray-900">IdeaHub</h1>
              <p className="text-xs text-gray-400">Ideation Management</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-gray-500">
              <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-semibold text-indigo-600">
                {currentUser[0].toUpperCase()}
              </div>
              <span>{currentUser}</span>
            </div>
            <button
              onClick={() => setShowNewForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Idea
            </button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Stats */}
        <StatsBar ideas={ideas} />

        {/* Filters */}
        <FilterBar filters={filters} onChange={setFilters} />

        {/* Results header */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {filteredIdeas.length === ideas.length
              ? `${ideas.length} idea${ideas.length !== 1 ? 's' : ''}`
              : `${filteredIdeas.length} of ${ideas.length} idea${ideas.length !== 1 ? 's' : ''}`}
          </p>
          {(filters.search || filters.status !== 'all' || filters.category !== 'all') && (
            <button
              onClick={() => setFilters(DEFAULT_FILTERS)}
              className="text-xs text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Ideas list */}
        {filteredIdeas.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            {ideas.length === 0 ? (
              <>
                <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                    />
                  </svg>
                </div>
                <h3 className="text-base font-semibold text-gray-700 mb-1">No ideas yet</h3>
                <p className="text-sm text-gray-400 mb-4">Be the first to share an idea!</p>
                <button
                  onClick={() => setShowNewForm(true)}
                  className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Submit an Idea
                </button>
              </>
            ) : (
              <>
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-gray-600 mb-1">No matching ideas</h3>
                <p className="text-xs text-gray-400">Try adjusting your filters</p>
              </>
            )}
          </div>
        ) : (
          <div className="grid gap-3">
            {filteredIdeas.map((idea) => (
              <IdeaCard
                key={idea.id}
                idea={idea}
                currentUser={currentUser}
                onVote={voteIdea}
                onClick={handleSelectIdea}
              />
            ))}
          </div>
        )}
      </main>

      {/* New Idea Modal */}
      {showNewForm && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={() => setShowNewForm(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">Submit New Idea</h2>
              <button
                onClick={() => setShowNewForm(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-6 py-5">
              <IdeaForm onSubmit={handleNewIdea} onCancel={() => setShowNewForm(false)} />
            </div>
          </div>
        </div>
      )}

      {/* Idea Detail Modal */}
      {currentSelectedIdea && (
        <IdeaDetail
          idea={currentSelectedIdea}
          currentUser={currentUser}
          onVote={voteIdea}
          onUpdateStatus={updateStatus}
          onUpdate={updateIdea}
          onDelete={deleteIdea}
          onAddComment={addComment}
          onClose={() => setSelectedIdea(null)}
        />
      )}
    </div>
  );
}
