import { useState, useEffect, useCallback } from 'react';
import type { Idea, IdeaStatus, IdeaCategory, Comment } from '../types';

const STORAGE_KEY = 'ideation_ideas';
const USER_KEY = 'ideation_user';

function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

function getUser(): string {
  let user = localStorage.getItem(USER_KEY);
  if (!user) {
    user = 'User_' + Math.random().toString(36).slice(2, 7);
    localStorage.setItem(USER_KEY, user);
  }
  return user;
}

function loadIdeas(): Idea[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveIdeas(ideas: Idea[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
}

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>(loadIdeas);
  const [currentUser] = useState<string>(getUser);

  useEffect(() => {
    saveIdeas(ideas);
  }, [ideas]);

  const addIdea = useCallback(
    (data: { title: string; description: string; category: IdeaCategory; tags: string[] }) => {
      const now = new Date().toISOString();
      const newIdea: Idea = {
        id: generateId(),
        title: data.title,
        description: data.description,
        category: data.category,
        status: 'draft',
        author: currentUser,
        votes: 0,
        votedBy: [],
        tags: data.tags,
        comments: [],
        createdAt: now,
        updatedAt: now,
      };
      setIdeas((prev) => [newIdea, ...prev]);
      return newIdea;
    },
    [currentUser]
  );

  const updateIdea = useCallback(
    (
      id: string,
      data: Partial<Pick<Idea, 'title' | 'description' | 'category' | 'tags' | 'status'>>
    ) => {
      setIdeas((prev) =>
        prev.map((idea) =>
          idea.id === id ? { ...idea, ...data, updatedAt: new Date().toISOString() } : idea
        )
      );
    },
    []
  );

  const deleteIdea = useCallback((id: string) => {
    setIdeas((prev) => prev.filter((idea) => idea.id !== id));
  }, []);

  const voteIdea = useCallback(
    (id: string) => {
      setIdeas((prev) =>
        prev.map((idea) => {
          if (idea.id !== id) return idea;
          const hasVoted = idea.votedBy.includes(currentUser);
          return {
            ...idea,
            votes: hasVoted ? idea.votes - 1 : idea.votes + 1,
            votedBy: hasVoted
              ? idea.votedBy.filter((u) => u !== currentUser)
              : [...idea.votedBy, currentUser],
            updatedAt: new Date().toISOString(),
          };
        })
      );
    },
    [currentUser]
  );

  const updateStatus = useCallback((id: string, status: IdeaStatus) => {
    setIdeas((prev) =>
      prev.map((idea) =>
        idea.id === id ? { ...idea, status, updatedAt: new Date().toISOString() } : idea
      )
    );
  }, []);

  const addComment = useCallback(
    (ideaId: string, content: string) => {
      const comment: Comment = {
        id: generateId(),
        author: currentUser,
        content,
        createdAt: new Date().toISOString(),
      };
      setIdeas((prev) =>
        prev.map((idea) =>
          idea.id === ideaId
            ? {
                ...idea,
                comments: [...idea.comments, comment],
                updatedAt: new Date().toISOString(),
              }
            : idea
        )
      );
    },
    [currentUser]
  );

  return {
    ideas,
    currentUser,
    addIdea,
    updateIdea,
    deleteIdea,
    voteIdea,
    updateStatus,
    addComment,
  };
}
