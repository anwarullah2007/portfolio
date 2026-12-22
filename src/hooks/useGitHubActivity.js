import { useEffect, useState } from 'react';

const GITHUB_CONTRIBUTIONS_ENDPOINT =
  'https://github-contributions-api.jogruber.de/v4';

export function useGitHubActivity(username) {
  const [state, setState] = useState({
    status: 'loading',
    totalContributions: null,
    contributions: [],
  });

  useEffect(() => {
    if (!username) {
      setState({ status: 'error', totalContributions: null, contributions: [] });
      return;
    }

    const controller = new AbortController();

    async function load() {
      setState((prev) => ({ ...prev, status: 'loading' }));

      try {
        const response = await fetch(
          `${GITHUB_CONTRIBUTIONS_ENDPOINT}/${encodeURIComponent(username)}?y=last`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        const contributions = Array.isArray(data?.contributions)
          ? data.contributions
          : [];

        if (contributions.length === 0) {
          setState({
            status: 'empty',
            totalContributions: null,
            contributions: [],
          });
          return;
        }

        const total =
          typeof data?.total?.lastYear === 'number'
            ? data.total.lastYear
            : null;

        setState({
          status: 'success',
          totalContributions: total,
          contributions,
        });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setState({
          status: 'error',
          totalContributions: null,
          contributions: [],
        });
      }
    }

    load();
    return () => controller.abort();
  }, [username]);

  return state;
}
