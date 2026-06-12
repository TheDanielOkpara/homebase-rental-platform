import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface UserProfile {
  email: string;
  fullName: string;
  phone: string;
  budget?: string;
  preferredLocations?: string[];
  propertyTypes?: string[];
}

interface UserContextType {
  isLoggedIn: boolean;
  userProfile: UserProfile | null;
  savedProperties: string[];
  profileComplete: boolean;
  login: (email: string) => void;
  logout: () => void;
  completeProfile: (profile: Omit<UserProfile, 'email'>) => void;
  toggleSaveProperty: (propertyId: string) => void;
  isPropertySaved: (propertyId: string) => boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    const saved = localStorage.getItem('isLoggedIn');
    return saved === 'true';
  });

  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [savedProperties, setSavedProperties] = useState<string[]>(() => {
    const saved = localStorage.getItem('savedProperties');
    return saved ? JSON.parse(saved) : [];
  });

  const [profileComplete, setProfileComplete] = useState(() => {
    const saved = localStorage.getItem('profileComplete');
    return saved === 'true';
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('isLoggedIn', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    if (userProfile) {
      localStorage.setItem('userProfile', JSON.stringify(userProfile));
    }
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('savedProperties', JSON.stringify(savedProperties));
  }, [savedProperties]);

  useEffect(() => {
    localStorage.setItem('profileComplete', String(profileComplete));
  }, [profileComplete]);

  const login = (email: string) => {
    setIsLoggedIn(true);
    setUserProfile({ email, fullName: '', phone: '' });
    setProfileComplete(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserProfile(null);
    setProfileComplete(false);
    setSavedProperties([]);
    localStorage.clear();
  };

  const completeProfile = (profile: Omit<UserProfile, 'email'>) => {
    if (userProfile) {
      const updatedProfile = { ...userProfile, ...profile };
      setUserProfile(updatedProfile);
      setProfileComplete(true);
    }
  };

  const toggleSaveProperty = (propertyId: string) => {
    setSavedProperties(prev =>
      prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  const isPropertySaved = (propertyId: string) => {
    return savedProperties.includes(propertyId);
  };

  return (
    <UserContext.Provider value={{
      isLoggedIn,
      userProfile,
      savedProperties,
      profileComplete,
      login,
      logout,
      completeProfile,
      toggleSaveProperty,
      isPropertySaved,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
