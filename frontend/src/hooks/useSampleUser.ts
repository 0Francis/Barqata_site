import { useState, useEffect } from 'react';
import { reportService, UserProfileReport } from '../services/reports';

export function useSampleUser() {
  const [userProfile, setUserProfile] = useState<UserProfileReport | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        setIsLoading(true);
        const data = await reportService.getSampleUserProfile();
        setUserProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load user');
      } finally {
        setIsLoading(false);
      }
    };

    loadUser();
  }, []);

  return { userProfile, isLoading, error };
}
