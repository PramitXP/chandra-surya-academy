import { createContext, useContext, useState, useEffect } from 'react';
import { db, auth } from '../firebase.js';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const SchoolContext = createContext(null);

const defaultData = {
  logo: {
    src: null,
    alt: 'Chandrasurya Academy Logo',
    text: 'Chandrasurya Academy',
  },
  hero: {
    schoolName: 'Chandrasurya Academy',
    motto: 'Excellence in Education, Character in Life',
    welcomeMessage:
      'Welcome to Chandrasurya Academy, where we nurture curious minds and build tomorrow\'s leaders. Our commitment to academic excellence and holistic development sets us apart.',
    backgroundImage: null,
  },
  about: {
    history:
      '',
    mission:
      '',
    vision:
      '',
    missionPoints: [
    ],
    gallery: [],
  },
  academics: [],
  staff: [],
  events: [],
  admissions: {
    content:
      'Welcome to Chandrasurya Academy admissions. We welcome applications from students who are eager to learn, grow, and contribute to our vibrant school community. Our admissions process is designed to be straightforward and transparent.',
    process: [],
    photos: [],
  },
  contact: {
    address: '',
    phone: '',
    email: '',
    officeHours: '',
    facebook: '',
    twitter: '',
    instagram: '',
    tiktok: '',
    mapPhoto: null,
  },
};

const FIRESTORE_DOC = doc(db, 'schoolData', 'main');

export function SchoolProvider({ children }) {
  const [data, setData] = useState(defaultData);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Listen to Firebase Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
    });
    return () => unsubscribe();
  }, []);

  // Load data from Firestore on mount
  useEffect(() => {
    const loadData = async () => {
      try {
        const snap = await getDoc(FIRESTORE_DOC);
        if (snap.exists()) {
          setData({ ...defaultData, ...snap.data() });
        }
      } catch (e) {
        console.error('Failed to load data from Firestore:', e);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Save data to Firestore whenever it changes
  useEffect(() => {
    if (loading) return;
    const saveData = async () => {
      try {
        await setDoc(FIRESTORE_DOC, data);
      } catch (e) {
        console.error('Failed to save data to Firestore:', e);
      }
    };
    saveData();
  }, [data, loading]);

  const updateSection = (section, value) => {
    setData((prev) => ({ ...prev, [section]: value }));
  };

  const updateField = (section, field, value) => {
    setData((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const addItem = (section, item) => {
    setData((prev) => ({
      ...prev,
      [section]: [...prev[section], item],
    }));
  };

  const deleteItem = (section, id) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }));
  };

  const updateItem = (section, id, updates) => {
    setData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  };

  const reorderItem = (section, id, direction) => {
    setData((prev) => {
      const arr = [...prev[section]];
      const idx = arr.findIndex((item) => item.id === id);
      if (direction === 'up' && idx > 0) {
        [arr[idx - 1], arr[idx]] = [arr[idx], arr[idx - 1]];
      } else if (direction === 'down' && idx < arr.length - 1) {
        [arr[idx], arr[idx + 1]] = [arr[idx + 1], arr[idx]];
      }
      return { ...prev, [section]: arr };
    });
  };

  const addGalleryPhoto = (photo) => {
    setData((prev) => ({
      ...prev,
      about: { ...prev.about, gallery: [...prev.about.gallery, photo] },
    }));
  };

  const deleteGalleryPhoto = (id) => {
    setData((prev) => ({
      ...prev,
      about: {
        ...prev.about,
        gallery: prev.about.gallery.filter((p) => p.id !== id),
      },
    }));
  };

  const addAdmissionsPhoto = (photo) => {
    setData((prev) => ({
      ...prev,
      admissions: {
        ...prev.admissions,
        photos: [...prev.admissions.photos, photo],
      },
    }));
  };

  const deleteAdmissionsPhoto = (id) => {
    setData((prev) => ({
      ...prev,
      admissions: {
        ...prev.admissions,
        photos: prev.admissions.photos.filter((p) => p.id !== id),
      },
    }));
  };

  const login = async (email, password) => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true;
    } catch (error) {
      console.error('Login error:', error.code, error.message);
      if (error.code === 'auth/invalid-credential') return 'Invalid email or password.';
      if (error.code === 'auth/user-not-found') return 'No account found with this email.';
      if (error.code === 'auth/wrong-password') return 'Incorrect password.';
      if (error.code === 'auth/too-many-requests') return 'Too many attempts. Try again later.';
      return error.message;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
        color: '#1a3a6b',
        fontSize: '1.2rem'
      }}>
        Loading...
      </div>
    );
  }

  return (
    <SchoolContext.Provider
      value={{
        data,
        isAuthenticated,
        updateSection,
        updateField,
        addItem,
        deleteItem,
        updateItem,
        reorderItem,
        addGalleryPhoto,
        deleteGalleryPhoto,
        addAdmissionsPhoto,
        deleteAdmissionsPhoto,
        login,
        logout,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  const ctx = useContext(SchoolContext);
  if (!ctx) throw new Error('useSchool must be used within SchoolProvider');
  return ctx;
}