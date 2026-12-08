import { useEffect, useState } from 'react';

export type Story = {
  id: string;
  title: string;
  hook: string;
  content: string;
  tags: string[];
  visibility: 'public' | 'premium';
  published: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type State = { stories: Story[]; loading: boolean; error: string; request: string };

/** Estimated reading time at ~200 words per minute. */
export function readTime(story: Story) {
  const words = (story.content || '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min`;
}

export function primaryTag(story: Story) {
  return story.tags?.find(Boolean) || '';
}

function isStory(s: any): s is Story {
  return !!s && typeof s.id === 'string' && typeof s.title === 'string' && s.published !== false;
}

function normalize(s: Story): Story {
  return {
    ...s,
    hook: s.hook || '',
    content: s.content || '',
    tags: Array.isArray(s.tags) ? s.tags.filter((t) => typeof t === 'string' && t.trim()) : [],
  };
}

/** Loads all public stories, or a single story when `id` is given. */
export function useStories(id?: string) {
  const request = id ?? '';
  const [state, setState] = useState<State>({ stories: [], loading: true, error: '', request });

  useEffect(() => {
    const controller = new AbortController();
    setState({ stories: [], loading: true, error: '', request });

    const env = (import.meta as any).env;
    const base = String(env.VITE_SUPABASE_URL || '').replace(/\/$/, '');
    const key = env.VITE_SUPABASE_ANON_KEY;
    if (!base || !key) {
      setState({ stories: [], loading: false, error: 'Stories configuration is missing.', request });
      return;
    }

    const url = `${base}/functions/v1/make-server-496a46c9/stories${id ? '/' + encodeURIComponent(id) : ''}`;
    fetch(url, { headers: { apikey: key, Authorization: `Bearer ${key}` }, signal: controller.signal })
      .then(async (res) => {
        if (res.status === 404) throw new Error('Story not found.');
        if (res.status === 403) throw new Error('This story is available to members only.');
        if (!res.ok) throw new Error('Stories are unavailable right now.');
        return res.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        const list = (id ? [data.story] : data.stories || []).filter(isStory).map(normalize);
        setState({ stories: list, loading: false, error: '', request });
      })
      .catch((e) => {
        if (!controller.signal.aborted) setState({ stories: [], loading: false, error: e.message, request });
      });

    return () => controller.abort();
  }, [id]);

  return state.request === request ? state : { stories: [], loading: true, error: '', request };
}
