import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { countriesApi } from '@/api';
import { toast } from '@/stores/toast';

/** "Discover a random country" — fetches a random profiled country and navigates to it. */
export function useRandomCountry() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const go = async () => {
    setLoading(true);
    try {
      const c = await countriesApi.random();
      navigate(`/countries/${c.slug}`);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  };
  return { go, loading };
}
