import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { BRAND, DEFAULT_SITE_SETTINGS } from '../data/brand';
import { INITIAL_PROJECTS } from '../data/projects';
import { SEO_SERVICES } from '../data/services';
import {
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
} from '../lib/firebase';
import {
  ContactSubmission,
  ContactSubmissionInput,
  Project,
  SEOServiceItem,
  SiteSettings,
} from '../types';

interface FirestoreProjectDoc extends Project {
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

interface AppDataContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingData: boolean;
  projects: Project[];
  rawProjectsMap: Record<string, FirestoreProjectDoc>;
  siteSettings: SiteSettings;
  services: SEOServiceItem[];
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  refreshPublicData: () => Promise<void>;
  saveProject: (project: Project) => Promise<void>;
  deleteProject: (project: Project) => Promise<void>;
  syncBaselineToFirestore: () => Promise<number>;
  saveSiteSettings: (settings: SiteSettings) => Promise<void>;
  saveServiceOverride: (service: SEOServiceItem) => Promise<void>;
  submitContactForm: (
    input: ContactSubmissionInput
  ) => Promise<{
    submissionId: string;
    savedToDatabase: boolean;
    emailNotificationSent: boolean;
    notificationMessage: string;
  }>;
  fetchContactSubmissions: () => Promise<ContactSubmission[]>;
  updateSubmissionStatus: (
    id: string,
    status: ContactSubmission['status'],
    adminNotes: string
  ) => Promise<void>;
  deleteSubmission: (id: string) => Promise<void>;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [firestoreProjects, setFirestoreProjects] = useState<Record<string, FirestoreProjectDoc>>({});
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [serviceOverrides, setServiceOverrides] = useState<
    Record<string, { title: string; shortDescription: string; introduction: string }>
  >({});

  // Track Firebase auth readiness and admin role
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.emailVerified) {
        if (currentUser.email === BRAND.adminEmail) {
          setIsAdmin(true);
        } else {
          try {
            const adminSnap = await getDoc(doc(db, 'admins', currentUser.uid));
            setIsAdmin(adminSnap.exists());
          } catch {
            setIsAdmin(false);
          }
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const refreshPublicData = useCallback(async () => {
    setLoadingData(true);
    try {
      // Load Firestore project overrides/additions
      const projectsQuery = query(collection(db, 'projects'), limit(200));
      const projectsSnap = await getDocs(projectsQuery);
      const nextProjectsMap: Record<string, FirestoreProjectDoc> = {};
      projectsSnap.forEach((docSnap) => {
        const data = docSnap.data() as FirestoreProjectDoc;
        nextProjectsMap[docSnap.id] = { ...data, id: docSnap.id };
      });
      setFirestoreProjects(nextProjectsMap);

      // Load Site Settings
      const settingsSnap = await getDoc(doc(db, 'siteSettings', 'main'));
      if (settingsSnap.exists()) {
        const data = settingsSnap.data() as Partial<SiteSettings>;
        setSiteSettings({
          ...DEFAULT_SITE_SETTINGS,
          ...data,
          portraitUrl: data.portraitUrl || DEFAULT_SITE_SETTINGS.portraitUrl,
        });
      }

      // Load Service Overrides
      const servicesSnap = await getDocs(query(collection(db, 'services'), limit(50)));
      const nextServices: Record<string, { title: string; shortDescription: string; introduction: string }> = {};
      servicesSnap.forEach((s) => {
        const d = s.data() as { title: string; shortDescription: string; introduction: string };
        nextServices[s.id] = d;
      });
      setServiceOverrides(nextServices);
    } catch (error) {
      // Keep baseline static data available if Firestore has not been seeded yet or is temporarily unreachable
      console.warn('Public Firestore fetch fallback to baseline dataset:', error);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    void refreshPublicData();
  }, [refreshPublicData]);

  // Merge baseline 39 projects with Firestore overrides/additions
  const projects = useMemo(() => {
    const mergedMap = new Map<string, Project>();
    for (const base of INITIAL_PROJECTS) {
      mergedMap.set(base.id, base);
    }
    for (const [id, remote] of Object.entries(firestoreProjects)) {
      if (remote.isDeleted) {
        mergedMap.delete(id);
      } else {
        mergedMap.set(id, remote);
      }
    }
    return Array.from(mergedMap.values()).sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  }, [firestoreProjects]);

  const services = useMemo(() => {
    return SEO_SERVICES.map((svc) => {
      const ov = serviceOverrides[svc.id];
      if (!ov) return svc;
      return {
        ...svc,
        title: ov.title || svc.title,
        shortDescription: ov.shortDescription || svc.shortDescription,
        introduction: ov.introduction || svc.introduction,
      };
    });
  }, [serviceOverrides]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleProvider);
  }, []);

  const signOutUser = useCallback(async () => {
    await signOut(auth);
  }, []);

  const saveProject = useCallback(
    async (project: Project) => {
      const existingRemote = firestoreProjects[project.id];
      const docRef = doc(db, 'projects', project.id);

      const cleanPayload = {
        id: project.id.trim().slice(0, 128),
        domain: project.domain.trim().slice(0, 200),
        url: project.url.trim().slice(0, 500),
        title: project.title.trim().slice(0, 180),
        slug: project.slug.trim().toLowerCase().slice(0, 150),
        industry: project.industry,
        country: project.country.trim().slice(0, 100),
        projectType: project.projectType.trim().slice(0, 120),
        seoFocus: project.seoFocus.slice(0, 12),
        description: project.description.trim().slice(0, 2000),
        caseStudyStatus: project.caseStudyStatus,
        aboutWebsite: (project.aboutWebsite || '').trim().slice(0, 3000),
        objectives: project.objectives.slice(0, 15),
        challenges: project.challenges.slice(0, 15),
        strategy: project.strategy.slice(0, 15),
        implementation: project.implementation.slice(0, 20),
        results: project.results.slice(0, 20),
        keyLearnings: project.keyLearnings.slice(0, 15),
        screenshotUrl: (project.screenshotUrl || '').trim().slice(0, 450000),
        featured: Boolean(project.featured),
        sortOrder: Number(project.sortOrder) || 99,
        isDeleted: Boolean(project.isDeleted),
        createdAt: existingRemote?.createdAt || serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(docRef, cleanPayload);
        await refreshPublicData();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `projects/${project.id}`);
      }
    },
    [firestoreProjects, refreshPublicData]
  );

  const deleteProject = useCallback(
    async (project: Project) => {
      const isBaseline = INITIAL_PROJECTS.some((p) => p.id === project.id);
      const docRef = doc(db, 'projects', project.id);
      try {
        if (isBaseline) {
          // Soft-delete baseline projects so they do not reappear from static seed
          await saveProject({ ...project, isDeleted: true });
        } else {
          await deleteDoc(docRef);
          await refreshPublicData();
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, `projects/${project.id}`);
      }
    },
    [refreshPublicData, saveProject]
  );

  const syncBaselineToFirestore = useCallback(async () => {
    try {
      const batch = writeBatch(db);
      let count = 0;
      for (const proj of INITIAL_PROJECTS) {
        if (!firestoreProjects[proj.id]) {
          const ref = doc(db, 'projects', proj.id);
          batch.set(ref, {
            ...proj,
            screenshotUrl: proj.screenshotUrl || '',
            isDeleted: false,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          count++;
        }
      }
      if (count > 0) {
        await batch.commit();
        await refreshPublicData();
      }
      return count;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'projects');
    }
  }, [firestoreProjects, refreshPublicData]);

  const saveSiteSettings = useCallback(
    async (settings: SiteSettings) => {
      try {
        await setDoc(doc(db, 'siteSettings', 'main'), {
          portraitUrl: (settings.portraitUrl || '').trim().slice(0, 550000),
          heroHeadline: settings.heroHeadline.trim().slice(0, 240),
          heroSupportingText: settings.heroSupportingText.trim().slice(0, 1600),
          aboutIntro: (settings.aboutIntro || '').trim().slice(0, 3000),
          businessEmail: (settings.businessEmail || '').trim().slice(0, 200),
          defaultMetaTitle: (settings.defaultMetaTitle || '').trim().slice(0, 120),
          defaultMetaDescription: (settings.defaultMetaDescription || '').trim().slice(0, 320),
          updatedAt: serverTimestamp(),
        });
        setSiteSettings(settings);
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteSettings/main');
      }
    },
    []
  );

  const saveServiceOverride = useCallback(
    async (service: SEOServiceItem) => {
      try {
        await setDoc(doc(db, 'services', service.id), {
          id: service.id,
          title: service.title.trim().slice(0, 120),
          shortDescription: service.shortDescription.trim().slice(0, 600),
          introduction: service.introduction.trim().slice(0, 2000),
          updatedAt: serverTimestamp(),
        });
        await refreshPublicData();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, `services/${service.id}`);
      }
    },
    [refreshPublicData]
  );

  const submitContactForm = useCallback(async (input: ContactSubmissionInput) => {
    if (input.websiteHoneypot && input.websiteHoneypot.trim() !== '') {
      throw new Error('Submission blocked by spam verification.');
    }

    const payload = {
      fullName: input.fullName.trim().slice(0, 120),
      businessName: input.businessName.trim().slice(0, 160),
      email: input.email.trim().slice(0, 200),
      phone: input.phone.trim().slice(0, 40),
      websiteUrl: input.websiteUrl.trim().slice(0, 400),
      country: input.country.trim().slice(0, 100),
      serviceRequired: input.serviceRequired.trim().slice(0, 140),
      monthlyBudget: input.monthlyBudget.trim().slice(0, 100),
      projectDescription: input.projectDescription.trim().slice(0, 4000),
      consentAccepted: true,
      status: 'new' as const,
      emailNotificationSent: false,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    let submissionId = '';
    try {
      const docRef = await addDoc(collection(db, 'contactSubmissions'), payload);
      submissionId = docRef.id;
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'contactSubmissions');
    }

    // Trigger backend email notification endpoint (honestly reports whether an email provider is configured)
    let emailNotificationSent = false;
    let notificationMessage =
      'Saved securely to the enquiry database. Email notifications are awaiting SMTP/Resend server configuration.';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionId,
          fullName: payload.fullName,
          businessName: payload.businessName,
          email: payload.email,
          phone: payload.phone,
          websiteUrl: payload.websiteUrl,
          country: payload.country,
          serviceRequired: payload.serviceRequired,
          monthlyBudget: payload.monthlyBudget,
          projectDescription: payload.projectDescription,
        }),
      });
      if (response.ok) {
        const result = (await response.json()) as {
          emailNotificationSent?: boolean;
          message?: string;
        };
        emailNotificationSent = Boolean(result.emailNotificationSent);
        if (result.message) {
          notificationMessage = result.message;
        }
      }
    } catch {
      // Non-fatal: Firestore submission already succeeded
    }

    return {
      submissionId,
      savedToDatabase: true,
      emailNotificationSent,
      notificationMessage,
    };
  }, []);

  const fetchContactSubmissions = useCallback(async () => {
    try {
      const q = query(
        collection(db, 'contactSubmissions'),
        orderBy('createdAt', 'desc'),
        limit(200)
      );
      const snap = await getDocs(q);
      return snap.docs.map((d) => ({
        ...(d.data() as Omit<ContactSubmission, 'id'>),
        id: d.id,
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'contactSubmissions');
    }
  }, []);

  const updateSubmissionStatus = useCallback(
    async (id: string, status: ContactSubmission['status'], adminNotes: string) => {
      try {
        await updateDoc(doc(db, 'contactSubmissions', id), {
          status,
          adminNotes: adminNotes.slice(0, 2000),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, `contactSubmissions/${id}`);
      }
    },
    []
  );

  const deleteSubmission = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contactSubmissions', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `contactSubmissions/${id}`);
    }
  }, []);

  const value: AppDataContextValue = {
    authReady,
    user,
    isAdmin,
    loadingData,
    projects,
    rawProjectsMap: firestoreProjects,
    siteSettings,
    services,
    signInWithGoogle,
    signOutUser,
    refreshPublicData,
    saveProject,
    deleteProject,
    syncBaselineToFirestore,
    saveSiteSettings,
    saveServiceOverride,
    submitContactForm,
    fetchContactSubmissions,
    updateSubmissionStatus,
    deleteSubmission,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within AppDataProvider');
  }
  return ctx;
}
