// Custom hook = ViewModel equivalent
// All state + logic lives here — screens stay clean

import { useCallback, useEffect, useState } from "react";
import newsApi from "../api/newsApi";

const useNews = () => {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("general");
  const [page, setPage] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const categories = [
    "General",
    "Technology",
    "Sports",
    "Business",
    "Entertainment",
    "Health",
    "Science",
  ];

  const fetchNews = useCallback(
    async (category = selectedCategory) => {
      setIsLoading(true);
      setError(null);
      setPage(1);

      try {
        const result = await newsApi.getTopHeadlines(category.toLowerCase());
        setArticles(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [selectedCategory],
  );

  // Pull to refresh
  const refresh = async () => {
    setIsRefreshing(true);
    try {
      const result = await newsApi.getTopHeadlines(selectedCategory);
      setArticles(result);
      setPage(1);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Load more — pagination
  const loadMore = async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);

    try {
      const nextPage = page + 1;
      const more = await newsApi.getTopHeadlines(
        selectedCategory.toLowerCase(),
        nextPage,
      );
      if (more.length > 0) {
        setArticles((prev) => [...prev, ...more]);
        setPage(nextPage);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const selectCategory = (category) => {
    setSelectedCategory(category.toLowerCase());
    fetchNews(category.toLowerCase());
  };

  // Runs once on mount — like initState() in Flutter
  useEffect(() => {
    fetchNews();
  }, []);

  return {
    articles,
    isLoading,
    error,
    selectedCategory,
    categories,
    isLoadingMore,
    isRefreshing,
    fetchNews,
    loadMore,
    refresh,
    selectCategory,
  };
};

export default useNews;
