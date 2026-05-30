import { useState, useEffect } from 'react';
import type { Post } from '../types';

/**
 * Demonstrates useEffect for data fetching with:
 * - loading state (useState)
 * - error handling (useState)
 * - cleanup on unmount (cancelled flag)
 */
export function usePosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchPosts() {
      try {
        setIsLoading(true);
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5'
        );
        if (!res.ok) throw new Error('Failed to fetch posts');
        const data: Post[] = await res.json();
        if (!cancelled) setPosts(data);
      } catch (err) {
        if (!cancelled)
          setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchPosts();

    return () => {
      cancelled = true; // cleanup: prevents state update after unmount
    };
  }, []); // empty deps = runs once on mount

  return { posts, isLoading, error };
}
