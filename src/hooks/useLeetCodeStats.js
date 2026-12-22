import { useEffect, useState } from 'react';

function parseFaisalResponse(data) {
  if (typeof data?.totalSolved !== 'number') return null;

  return {
    totalSolved: data.totalSolved,
    easySolved: typeof data.easySolved === 'number' ? data.easySolved : null,
    mediumSolved: typeof data.mediumSolved === 'number' ? data.mediumSolved : null,
    hardSolved: typeof data.hardSolved === 'number' ? data.hardSolved : null,
    totalQuestions:
      typeof data.totalQuestions === 'number' ? data.totalQuestions : null,
    totalEasy: typeof data.totalEasy === 'number' ? data.totalEasy : null,
    totalMedium: typeof data.totalMedium === 'number' ? data.totalMedium : null,
    totalHard: typeof data.totalHard === 'number' ? data.totalHard : null,
    source: 'leetcode-api-faisalshohag.vercel.app',
  };
}

function parseAlfaResponse(data) {
  if (typeof data?.solvedProblem !== 'number') return null;

  return {
    totalSolved: data.solvedProblem,
    easySolved: typeof data.easySolved === 'number' ? data.easySolved : null,
    mediumSolved: typeof data.mediumSolved === 'number' ? data.mediumSolved : null,
    hardSolved: typeof data.hardSolved === 'number' ? data.hardSolved : null,
    totalQuestions: null,
    totalEasy: null,
    totalMedium: null,
    totalHard: null,
    source: 'alfa-leetcode-api.onrender.com',
  };
}

export function useLeetCodeStats(username) {
  const [state, setState] = useState({
    status: 'loading',
    stats: null,
  });

  useEffect(() => {
    if (!username) {
      setState({ status: 'error', stats: null });
      return;
    }

    const controller = new AbortController();
    const encoded = encodeURIComponent(username);

    async function load() {
      setState({ status: 'loading', stats: null });

      const sources = [
        {
          url: `https://leetcode-api-faisalshohag.vercel.app/${encoded}`,
          parse: parseFaisalResponse,
        },
        {
          url: `https://alfa-leetcode-api.onrender.com/${encoded}/solved`,
          parse: parseAlfaResponse,
        },
      ];

      for (const source of sources) {
        try {
          const response = await fetch(source.url, {
            signal: controller.signal,
          });
          if (!response.ok) continue;
          const data = await response.json();
          const parsed = source.parse(data);
          if (parsed) {
            setState({ status: 'success', stats: parsed });
            return;
          }
        } catch (err) {
          if (err.name === 'AbortError') return;
        }
      }

      setState({ status: 'error', stats: null });
    }

    load();
    return () => controller.abort();
  }, [username]);

  return state;
}
