import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  FolderSync,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Trash2,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import { BRAND } from '../data/brand';
import { INITIAL_PROJECTS } from '../data/projects';
import { useAppData } from '../context/AppDataContext';
import {
  CaseStudyStatus,
  ContactSubmission,
  PerformanceMetricRow,
  Project,
  ProjectIndustry,
  SEOServiceItem,
  SiteSettings,
} from '../types';
import { usePageSeo } from '../utils/seo';

type AdminTab = 'overview' | 'projects' | 'settings' | 'services' | 'submissions';

const INDUSTRIES: ProjectIndustry[] = [
  'Healthcare & Medical',
  'Dental',
  'Home Services',
  'Local Services',
  'Professional Services',
  'Other Industries',
];

const CASE_STUDY_STATUSES: CaseStudyStatus[] = [
  'Outline Ready',
  'In Progress',
  'Verified Case Study',
  'Data Pending',
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

async function compressImageFile(file: File, maxDim = 1000, quality = 0.84): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = () => reject(new Error('Invalid image file'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

function createEmptyProject(nextOrder: number): Project {
  return {
    id: `proj-${Date.now()}`,
    domain: '',
    url: 'https://',
    title: '',
    slug: '',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    projectType: 'SEO Strategy & Implementation',
    seoFocus: ['Technical SEO', 'On-Page SEO'],
    description: '',
    caseStudyStatus: 'Outline Ready',
    aboutWebsite: '',
    objectives: ['Improve organic search visibility for core target services'],
    challenges: ['Editable challenge placeholder'],
    strategy: ['Technical SEO audit and search-intent mapping'],
    implementation: ['Editable implementation log'],
    results: [],
    keyLearnings: ['Editable key learning'],
    screenshotUrl: '',
    featured: false,
    sortOrder: nextOrder,
  };
}

export function AdminPage() {
  const {
    authReady,
    user,
    isAdmin,
    projects,
    rawProjectsMap,
    siteSettings,
    services,
    signInWithGoogle,
    signOutUser,
    saveProject,
    deleteProject,
    syncBaselineToFirestore,
    saveSiteSettings,
    saveServiceOverride,
    fetchContactSubmissions,
    updateSubmissionStatus,
    deleteSubmission,
  } = useAppData();

  usePageSeo({
    title: `Admin Dashboard | ${BRAND.brandName}`,
    description: 'Authenticated portfolio and enquiry management dashboard.',
    canonicalPath: '/admin',
    noindex: true,
  });

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [authError, setAuthError] = useState<string | null>(null);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  // Portfolio management state
  const [projectSearch, setProjectSearch] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [savingProject, setSavingProject] = useState(false);

  // Site settings state
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(siteSettings);
  const [savingSettings, setSavingSettings] = useState(false);

  // Services edit state
  const [editingService, setEditingService] = useState<SEOServiceItem | null>(null);
  const [savingService, setSavingService] = useState(false);

  // Submissions state
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [selectedSub, setSelectedSub] = useState<ContactSubmission | null>(null);

  useEffect(() => {
    setSettingsForm(siteSettings);
  }, [siteSettings]);

  const loadSubmissions = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingSubs(true);
    try {
      const list = await fetchContactSubmissions();
      setSubmissions(list);
    } catch (err) {
      setStatusBanner(
        err instanceof Error ? err.message : 'Unable to fetch contact submissions.'
      );
    } finally {
      setLoadingSubs(false);
    }
  }, [fetchContactSubmissions, isAdmin]);

  useEffect(() => {
    if (isAdmin && (activeTab === 'submissions' || activeTab === 'overview')) {
      void loadSubmissions();
    }
  }, [isAdmin, activeTab, loadSubmissions]);

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter((p) =>
      `${p.domain} ${p.title} ${p.industry} ${p.country}`.toLowerCase().includes(q)
    );
  }, [projects, projectSearch]);

  const syncedCount = useMemo(
    () => INITIAL_PROJECTS.filter((p) => Boolean(rawProjectsMap[p.id])).length,
    [rawProjectsMap]
  );

  const handleLogin = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in was cancelled or failed.');
    }
  };

  const handleSyncBaseline = async () => {
    setStatusBanner(null);
    try {
      const added = await syncBaselineToFirestore();
      setStatusBanner(
        added > 0
          ? `Synced ${added} baseline portfolio projects to Firestore.`
          : 'All 39 baseline projects are already synced to Firestore.'
      );
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Sync failed.');
    }
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setSavingProject(true);
    setStatusBanner(null);
    try {
      const cleanSlug = editingProject.slug.trim() || slugify(editingProject.domain || editingProject.title);
      await saveProject({
        ...editingProject,
        slug: cleanSlug,
      });
      setStatusBanner(`Saved project "${editingProject.domain || editingProject.title}".`);
      setEditingProject(null);
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSavingProject(false);
    }
  };

  const handleDeleteProject = async (proj: Project) => {
    setStatusBanner(null);
    try {
      await deleteProject(proj);
      setStatusBanner(`Removed project "${proj.domain}".`);
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Failed to remove project.');
    }
  };

  const handlePortraitUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 960, 0.86);
      setSettingsForm((prev) => ({ ...prev, portraitUrl: dataUrl }));
      setStatusBanner('Portrait prepared. Click "Save Site Settings" to publish.');
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Could not process image.');
    }
  };

  const handleScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    try {
      const dataUrl = await compressImageFile(file, 1100, 0.82);
      setEditingProject({ ...editingProject, screenshotUrl: dataUrl });
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Could not process screenshot.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setStatusBanner(null);
    try {
      await saveSiteSettings(settingsForm);
      setStatusBanner('Site settings and SEO metadata updated.');
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Failed to save site settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSavingService(true);
    try {
      await saveServiceOverride(editingService);
      setStatusBanner(`Updated service "${editingService.title}".`);
      setEditingService(null);
    } catch (err) {
      setStatusBanner(err instanceof Error ? err.message : 'Failed to save service.');
    } finally {
      setSavingService(false);
    }
  };

  const exportSubmissionsCsv = () => {
    if (submissions.length === 0) return;
    const headers = [
      'ID',
      'Full Name',
      'Business Name',
      'Email',
      'Phone',
      'Website URL',
      'Country',
      'Service Required',
      'Monthly Budget',
      'Status',
      'Project Description',
    ];
    const escapeCsv = (val: string) => `"${(val || '').replace(/"/g, '""')}"`;
    const rows = submissions.map((s) =>
      [
        s.id,
        s.fullName,
        s.businessName,
        s.email,
        s.phone,
        s.websiteUrl,
        s.country,
        s.serviceRequired,
        s.monthlyBudget,
        s.status,
        s.projectDescription,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seo-expert-surya-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-600">Checking authentication status...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center mx-auto mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
            Administrator Sign-In
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed mb-6">
            Sign in with your verified Google administrator account to manage portfolio projects,
            case study metrics, portrait media, and client enquiries.
          </p>
          {authError && (
            <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              {authError}
            </p>
          )}
          <button
            type="button"
            onClick={handleLogin}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors"
          >
            Sign in with Google
          </button>
          <p className="text-xs text-slate-500 mt-4">
            Protected by Firebase Authentication and Firestore security rules.
          </p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900 mb-2">
            Access Restricted
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            The signed-in account (<span className="font-mono">{user.email}</span>) does not have
            administrator permissions for this website.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={signOutUser}
              className="px-4 py-2 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800"
            >
              Sign Out
            </button>
            <Link
              to="/"
              className="px-4 py-2 text-sm font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-slate-50">
      {/* Top Admin Bar */}
      <div className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-blue-400 font-medium">CMS &amp; Enquiry Console</p>
            <h1 className="font-display text-xl font-bold text-white">
              {BRAND.brandName} Admin
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-300 hidden sm:inline">{user.email}</span>
            <button
              type="button"
              onClick={signOutUser}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-200 border border-slate-700 rounded-lg hover:bg-slate-800"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-200 pb-4">
          {[
            { id: 'overview', label: 'Overview', icon: LayoutDashboard },
            { id: 'projects', label: `Portfolio (${projects.length})`, icon: FolderSync },
            { id: 'submissions', label: `Enquiries (${submissions.length})`, icon: Inbox },
            { id: 'services', label: 'Services', icon: Wrench },
            { id: 'settings', label: 'Portrait & SEO Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as AdminTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {statusBanner && (
          <div className="mb-6 p-4 rounded-xl bg-white border border-blue-200 text-sm text-slate-800 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0" />
              <span>{statusBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <span className="text-xs text-slate-500">Active Portfolio Projects</span>
                <p className="font-mono text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {projects.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <span className="text-xs text-slate-500">Synced to Firestore</span>
                <p className="font-mono text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {syncedCount} / {INITIAL_PROJECTS.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <span className="text-xs text-slate-500">Contact Enquiries</span>
                <p className="font-mono text-3xl font-bold text-slate-900 mt-1 tabular-nums">
                  {submissions.length}
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-5">
                <span className="text-xs text-slate-500">Portrait Status</span>
                <p className="text-sm font-semibold text-slate-900 mt-2">
                  {siteSettings.portraitUrl ? 'Custom Portrait Active' : 'Using Identity Fallback'}
                </p>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Sync Baseline Portfolio to Firestore
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Persist all 39 supplied website records directly into your Firestore{' '}
                  <span className="font-mono text-xs">projects</span> collection for full cloud
                  management.
                </p>
              </div>
              <button
                type="button"
                onClick={handleSyncBaseline}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap"
              >
                <FolderSync className="w-4 h-4" />
                Sync Baseline Projects
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: PROJECTS */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={projectSearch}
                  onChange={(e) => setProjectSearch(e.target.value)}
                  placeholder="Filter projects by domain or industry..."
                  className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
              <button
                type="button"
                onClick={() => setEditingProject(createEmptyProject(projects.length + 1))}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                Add Project
              </button>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                      <th className="py-3 px-4">Domain</th>
                      <th className="py-3 px-4">Industry</th>
                      <th className="py-3 px-4">Country</th>
                      <th className="py-3 px-4">Case Study</th>
                      <th className="py-3 px-4">Metrics</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredProjects.map((proj) => (
                      <tr key={proj.id} className="hover:bg-slate-50">
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-900">{proj.domain}</div>
                          <div className="text-xs text-slate-500">{proj.title}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-700 whitespace-nowrap">
                          {proj.industry}
                        </td>
                        <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                          {proj.country}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600 whitespace-nowrap">
                          {proj.caseStudyStatus}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                          {proj.results.length} rows
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                          <Link
                            to={`/case-studies/${proj.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-md hover:bg-slate-100"
                          >
                            View
                            <ExternalLink className="w-3 h-3" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setEditingProject({ ...proj })}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(proj)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-md hover:bg-red-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTACT SUBMISSIONS */}
        {activeTab === 'submissions' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Client Contact Enquiries
                </h2>
                <p className="text-xs text-slate-500">
                  Private enquiries stored in Firestore with strict admin-only read rules.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={loadSubmissions}
                  disabled={loadingSubs}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingSubs ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={exportSubmissionsCsv}
                  disabled={submissions.length === 0}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export CSV
                </button>
              </div>
            </div>

            {submissions.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
                <p className="text-sm font-medium text-slate-700">No contact submissions yet.</p>
                <p className="text-xs text-slate-500 mt-1">
                  Enquiries submitted via the Contact page will appear here immediately.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
                  <div className="divide-y divide-slate-200">
                    {submissions.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSelectedSub(sub)}
                        className={`w-full text-left p-4 hover:bg-slate-50 transition-colors ${
                          selectedSub?.id === sub.id ? 'bg-blue-50/70' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-semibold text-sm text-slate-900">
                            {sub.fullName}
                            {sub.businessName ? ` · ${sub.businessName}` : ''}
                          </span>
                          <span className="text-xs font-mono text-blue-700 uppercase">
                            {sub.status}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600">
                          {sub.serviceRequired} · {sub.country} · {sub.email}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  {selectedSub ? (
                    <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-display text-lg font-bold text-slate-900">
                            {selectedSub.fullName}
                          </h3>
                          <p className="text-xs text-slate-500">{selectedSub.businessName}</p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            await deleteSubmission(selectedSub.id);
                            setSelectedSub(null);
                            await loadSubmissions();
                          }}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          aria-label="Delete enquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-2 text-xs text-slate-700 border-t border-b border-slate-100 py-4">
                        <p>
                          <strong>Email:</strong> {selectedSub.email}
                        </p>
                        <p>
                          <strong>Phone:</strong> {selectedSub.phone}
                        </p>
                        <p>
                          <strong>Website:</strong> {selectedSub.websiteUrl || 'Not provided'}
                        </p>
                        <p>
                          <strong>Country:</strong> {selectedSub.country}
                        </p>
                        <p>
                          <strong>Service:</strong> {selectedSub.serviceRequired}
                        </p>
                        <p>
                          <strong>Budget:</strong> {selectedSub.monthlyBudget || 'Not specified'}
                        </p>
                        <div className="pt-2">
                          <strong className="block mb-1">Project Description:</strong>
                          <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                            {selectedSub.projectDescription}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="block text-xs font-semibold text-slate-700">
                          Status
                          <select
                            value={selectedSub.status}
                            onChange={(e) =>
                              setSelectedSub({
                                ...selectedSub,
                                status: e.target.value as ContactSubmission['status'],
                              })
                            }
                            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>
                        </label>

                        <label className="block text-xs font-semibold text-slate-700">
                          Admin Notes
                          <textarea
                            rows={3}
                            value={selectedSub.adminNotes || ''}
                            onChange={(e) =>
                              setSelectedSub({ ...selectedSub, adminNotes: e.target.value })
                            }
                            className="mt-1 w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                          />
                        </label>

                        <button
                          type="button"
                          onClick={async () => {
                            await updateSubmissionStatus(
                              selectedSub.id,
                              selectedSub.status,
                              selectedSub.adminNotes || ''
                            );
                            setStatusBanner('Submission status updated.');
                            await loadSubmissions();
                          }}
                          className="w-full py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                        >
                          Save Enquiry Update
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                      Select an enquiry on the left to view full details and update status.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((svc) => (
              <div
                key={svc.id}
                className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-xs text-blue-700">Category {svc.code}</span>
                  <h3 className="font-display text-lg font-bold text-slate-900 mt-1">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{svc.shortDescription}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingService({ ...svc })}
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Service Copy
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: SITE SETTINGS & PORTRAIT */}
        {activeTab === 'settings' && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 max-w-4xl space-y-6"
          >
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900">
                Personal Portrait, Homepage Copy &amp; Global SEO Metadata
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Upload your actual professional photograph (stored safely without altering facial
                identity) and customize homepage &amp; SEO metadata.
              </p>
            </div>

            {/* Portrait Upload / URL */}
            <div className="p-5 border border-slate-200 rounded-xl bg-slate-50 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Primary Personal Branding Photograph
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Upload a JPG/PNG/WebP portrait or paste an image URL.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 cursor-pointer whitespace-nowrap">
                  <Upload className="w-3.5 h-3.5" />
                  Upload Portrait Image
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handlePortraitUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              <input
                type="text"
                value={settingsForm.portraitUrl}
                onChange={(e) => setSettingsForm({ ...settingsForm, portraitUrl: e.target.value })}
                placeholder="Or paste image URL (https://...)"
                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg"
              />

              {settingsForm.portraitUrl && (
                <div className="flex items-center gap-4">
                  <img
                    src={settingsForm.portraitUrl}
                    alt="Portrait preview"
                    className="w-20 h-24 object-cover object-top rounded-lg border border-slate-300"
                  />
                  <button
                    type="button"
                    onClick={() => setSettingsForm({ ...settingsForm, portraitUrl: '' })}
                    className="text-xs font-medium text-red-600 hover:underline"
                  >
                    Remove Portrait
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Hero Headline
                </label>
                <input
                  type="text"
                  required
                  value={settingsForm.heroHeadline}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroHeadline: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Hero Supporting Text
                </label>
                <textarea
                  rows={4}
                  required
                  value={settingsForm.heroSupportingText}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, heroSupportingText: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  About Page Intro
                </label>
                <textarea
                  rows={3}
                  value={settingsForm.aboutIntro}
                  onChange={(e) => setSettingsForm({ ...settingsForm, aboutIntro: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Public Business Email (Optional)
                  </label>
                  <input
                    type="email"
                    value={settingsForm.businessEmail}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, businessEmail: e.target.value })
                    }
                    placeholder="contact@yourdomain.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800 mb-1">
                    Homepage Meta Title
                  </label>
                  <input
                    type="text"
                    value={settingsForm.defaultMetaTitle}
                    onChange={(e) =>
                      setSettingsForm({ ...settingsForm, defaultMetaTitle: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-800 mb-1">
                  Homepage Meta Description
                </label>
                <textarea
                  rows={2}
                  value={settingsForm.defaultMetaDescription}
                  onChange={(e) =>
                    setSettingsForm({ ...settingsForm, defaultMetaDescription: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingSettings}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              {savingSettings ? 'Saving...' : 'Save Site Settings'}
            </button>
          </form>
        )}
      </div>

      {/* PROJECT EDITOR MODAL */}
      {editingProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit portfolio project"
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-200">
              <h2 className="font-display text-xl font-bold text-slate-900">
                {editingProject.domain ? `Edit ${editingProject.domain}` : 'Add Portfolio Project'}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                aria-label="Close project editor"
                className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProject} className="space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Website Domain *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.domain}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, domain: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Website URL *</label>
                  <input
                    type="url"
                    required
                    value={editingProject.url}
                    onChange={(e) => setEditingProject({ ...editingProject, url: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Project Title *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.title}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, title: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Case Study Slug *</label>
                  <input
                    type="text"
                    required
                    value={editingProject.slug}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, slug: slugify(e.target.value) })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Industry Category</label>
                  <select
                    value={editingProject.industry}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        industry: e.target.value as ProjectIndustry,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Target Country</label>
                  <input
                    type="text"
                    required
                    value={editingProject.country}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, country: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Project Type</label>
                  <input
                    type="text"
                    required
                    value={editingProject.projectType}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, projectType: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">Case Study Status</label>
                  <select
                    value={editingProject.caseStudyStatus}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        caseStudyStatus: e.target.value as CaseStudyStatus,
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    {CASE_STUDY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-800 mb-1">
                  SEO Focus Tags (comma separated)
                </label>
                <input
                  type="text"
                  value={editingProject.seoFocus.join(', ')}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      seoFocus: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-800 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  value={editingProject.description}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, description: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-800 mb-1">About the Website</label>
                <textarea
                  rows={2}
                  value={editingProject.aboutWebsite}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, aboutWebsite: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>

              {/* Screenshot Upload */}
              <div className="p-4 border border-slate-200 rounded-xl bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-slate-800">Project Screenshot (Optional)</span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 rounded-md cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    Upload Screenshot
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleScreenshotUpload}
                      className="sr-only"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  placeholder="Or paste screenshot URL"
                  value={editingProject.screenshotUrl || ''}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, screenshotUrl: e.target.value })
                  }
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    SEO Objectives (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProject.objectives.join('\n')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        objectives: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    SEO Challenges (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProject.challenges.join('\n')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        challenges: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    SEO Strategy (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProject.strategy.join('\n')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        strategy: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-800 mb-1">
                    SEO Implementation (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={editingProject.implementation.join('\n')}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        implementation: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              {/* Verified Before & After Metrics Editor */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">
                    Verified Before &amp; After Performance Metrics
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingProject({
                        ...editingProject,
                        results: [
                          ...editingProject.results,
                          { metric: '', before: '', after: '', timeframe: '', notes: '' },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 rounded-md hover:bg-blue-100"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Metric Row
                  </button>
                </div>

                {editingProject.results.map((row: PerformanceMetricRow, idx: number) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Metric"
                      value={row.metric}
                      onChange={(e) => {
                        const next = [...editingProject.results];
                        next[idx] = { ...row, metric: e.target.value };
                        setEditingProject({ ...editingProject, results: next });
                      }}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Before"
                      value={row.before}
                      onChange={(e) => {
                        const next = [...editingProject.results];
                        next[idx] = { ...row, before: e.target.value };
                        setEditingProject({ ...editingProject, results: next });
                      }}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="After"
                      value={row.after}
                      onChange={(e) => {
                        const next = [...editingProject.results];
                        next[idx] = { ...row, after: e.target.value };
                        setEditingProject({ ...editingProject, results: next });
                      }}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Timeframe"
                      value={row.timeframe}
                      onChange={(e) => {
                        const next = [...editingProject.results];
                        next[idx] = { ...row, timeframe: e.target.value };
                        setEditingProject({ ...editingProject, results: next });
                      }}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const next = editingProject.results.filter((_, i) => i !== idx);
                        setEditingProject({ ...editingProject, results: next });
                      }}
                      className="px-2.5 py-1.5 text-xs text-red-600 border border-red-200 rounded hover:bg-red-50"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={editingProject.featured}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, featured: e.target.checked })
                    }
                    className="w-4 h-4 rounded border-slate-300"
                  />
                  <span className="font-medium text-slate-800">Featured on Homepage</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
                    className="px-4 py-2 text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingProject}
                    className="inline-flex items-center gap-2 px-5 py-2 font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-60"
                  >
                    <Save className="w-4 h-4" />
                    {savingProject ? 'Saving...' : 'Save Project'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SERVICE EDITOR MODAL */}
      {editingService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit service copy"
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Edit Service: {editingService.title}
              </h2>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveService} className="space-y-4 text-sm">
              <div>
                <label className="block font-medium text-slate-800 mb-1">Service Title</label>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) =>
                    setEditingService({ ...editingService, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-800 mb-1">Short Description</label>
                <textarea
                  rows={2}
                  required
                  value={editingService.shortDescription}
                  onChange={(e) =>
                    setEditingService({ ...editingService, shortDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-800 mb-1">Introduction</label>
                <textarea
                  rows={4}
                  required
                  value={editingService.introduction}
                  onChange={(e) =>
                    setEditingService({ ...editingService, introduction: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingService}
                  className="px-5 py-2 font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
                >
                  {savingService ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
