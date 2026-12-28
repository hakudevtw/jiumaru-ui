'use client';
import { useEffect, useState } from 'react';
import { REPO_URL } from '../lib/repo';

const API = REPO_URL.replace('github.com', 'api.github.com/repos');

/** The repo's GitHub stars, or 0 when there is no answer, as while the repo is private. */
export function useStars() {
  const [stars, setStars] = useState(0);
  useEffect(() => {
    void fetch(API)
      .then((response) => (response.ok ? response.json() : undefined))
      .then((repo: { stargazers_count?: number } | undefined) =>
        setStars(repo?.stargazers_count ?? 0),
      )
      .catch(() => {});
  }, []);
  return stars;
}
