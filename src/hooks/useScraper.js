import { useState } from 'react';

// This hook acts as a lightweight Interactor
export const useScraper = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const triggerHello = async () => {
    setLoading(true);
    try {
      // Replace with your actual backend URL if different
      const response = await fetch('http://localhost:8080/hello');
      const result = await response.json();
      setData(result.message);
    } catch (error) {
      console.error("Scraping connection failed", error);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, triggerHello };
};
