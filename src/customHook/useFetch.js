import React from 'react';

export const useFetch = (url) => {
  const [data, setData] = React.useState([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    const controller = new AbortController();
    async function fetchData() {
      setIsLoading(true);
      setError('');
      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`Getting HTTP ${response.status}`);
        const jsonData = await response.json();
        if (!controller.signal.aborted) {
          setData(jsonData);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    fetchData();
    return () => controller.abort();
  }, [url]);
  return { data, isLoading, error };
};
