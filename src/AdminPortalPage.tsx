import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  Edit3,
  ImagePlus,
  KeyRound,
  Lock,
  LogOut,
  Newspaper,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { SCHOOL_CONFIG, type ImageSlot } from '@/src/config/schoolConfig';
import {
  type AdminUser,
  type EditableEventItem,
  type EditableKeyDate,
  type SchoolMediaState,
  compressImageFile,
  fetchAuthStatus,
  fetchSchoolMediaState,
  getDefaultSchoolMediaState,
  loginAdmin,
  resetSchoolMediaStateRemote,
  saveSchoolMediaStateRemote,
  setupAdminPasscode,
} from '@/src/lib/schoolEventsStore';
import { Button } from '@/src/components/ui/Button';
import { inputBaseClass } from '@/src/components/ui/FormField';

type PanelTab = 'events' | 'dates' | 'photos';

const dashboardInputClass = `${inputBaseClass.replace('rounded-xl', 'rounded-2xl')} border-[#D8DDE3] bg-[#F8F9FB] focus:border-[#6B1D2F] focus:bg-white focus:ring-[#6B1D2F]/20`;

const PRESET_IMAGES = [
  {
    label: 'Campus Courtyard & Learners',
    src: SCHOOL_CONFIG.images.hero.src,
  },
  {
    label: 'ICT Laboratory',
    src: SCHOOL_CONFIG.images.gallery[1].src,
  },
  {
    label: 'School Bus Fleet',
    src: SCHOOL_CONFIG.images.excursion.src,
  },
  {
    label: 'Boarding Dormitory',
    src: SCHOOL_CONFIG.images.boarding.src,
  },
  {
    label: 'Student Leaders & Scouts',
    src: SCHOOL_CONFIG.images.sports.src,
  },
  {
    label: 'Faculty & Staff Team',
    src: SCHOOL_CONFIG.images.music.src,
  },
];

export default function AdminPortalPage() {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [authUser, setAuthUser] = useState<AdminUser | null>(null);
  const [mediaState, setMediaState] = useState<SchoolMediaState>(() =>
    getDefaultSchoolMediaState()
  );

  const [activeTab, setActiveTab] = useState<PanelTab>('events');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const [needsSetup, setNeedsSetup] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPasscode, setLoginPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  // Event form state
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventCategory, setEventCategory] = useState('School Event');
  const [eventSummary, setEventSummary] = useState('');
  const [eventImageSrc, setEventImageSrc] = useState<string>(PRESET_IMAGES[0].src);

  // Key Date form state
  const [newDateLabel, setNewDateLabel] = useState('');
  const [newDateValue, setNewDateValue] = useState('');

  // Gallery photo form state
  const [photoCaption, setPhotoCaption] = useState('');
  const [photoSrc, setPhotoSrc] = useState('');
  const [photoError, setPhotoError] = useState<string | null>(null);

  useEffect(() => {
    fetchAuthStatus()
      .then((res) => setNeedsSetup(res.needsSetup))
      .catch(() => setNeedsSetup(false));
    fetchSchoolMediaState().then(setMediaState);
  }, []);

  const showToast = (msg: string) => {
    setErrorBanner(null);
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const handleLogout = () => {
    setAuthToken(null);
    setAuthUser(null);
  };

  const persistRemote = async (nextState: SchoolMediaState, successMsg: string) => {
    if (!authToken) return;
    try {
      const saved = await saveSchoolMediaStateRemote(nextState, authToken);
      setMediaState(saved);
      showToast(successMsg);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save changes.';
      setErrorBanner(msg);
      if (/session|auth/i.test(msg)) {
        handleLogout();
      }
    }
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (!loginEmail.trim() || !loginPasscode) {
      setAuthError('Enter your authorized email and passcode.');
      return;
    }

    if (needsSetup) {
      if (loginPasscode.length < 8) {
        setAuthError('Passcode must be at least 8 characters.');
        return;
      }
      if (loginPasscode !== confirmPasscode) {
        setAuthError('Passcodes do not match.');
        return;
      }
    }

    setAuthLoading(true);
    try {
      const res = needsSetup
        ? await setupAdminPasscode(loginEmail.trim(), loginPasscode)
        : await loginAdmin(loginEmail.trim(), loginPasscode);

      setNeedsSetup(false);
      setLoginPasscode('');
      setConfirmPasscode('');
      setAuthToken(res.token);
      setAuthUser(res.user);
      const latestMedia = await fetchSchoolMediaState();
      setMediaState(latestMedia);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthLoading(false);
    }
  };

  const resetEventForm = () => {
    setEditingEventId(null);
    setEventTitle('');
    setEventDate('');
    setEventCategory('School Event');
    setEventSummary('');
    setEventImageSrc(PRESET_IMAGES[0].src);
  };

  const handleStartEditEvent = (item: EditableEventItem) => {
    setEditingEventId(item.id);
    setEventTitle(item.title);
    setEventDate(item.date);
    setEventCategory(item.category);
    setEventSummary(item.summary);
    setEventImageSrc(item.imageSrc || PRESET_IMAGES[0].src);
  };

  const handleEventImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1000);
      setEventImageSrc(dataUrl);
    } catch {
      setErrorBanner('Could not process that image. Try a JPG or PNG file.');
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle.trim() || !eventDate.trim() || !eventSummary.trim()) {
      setErrorBanner('Please enter event title, date, and summary.');
      return;
    }

    let nextEvents: EditableEventItem[];
    if (editingEventId) {
      nextEvents = mediaState.events.map((ev) =>
        ev.id === editingEventId
          ? {
              ...ev,
              title: eventTitle.trim(),
              date: eventDate.trim(),
              category: eventCategory.trim() || 'School Event',
              summary: eventSummary.trim(),
              imageSrc: eventImageSrc,
              imageAlt: eventTitle.trim(),
            }
          : ev
      );
      await persistRemote({ ...mediaState, events: nextEvents }, 'Event updated.');
    } else {
      const newItem: EditableEventItem = {
        id: `ev-${Date.now()}`,
        title: eventTitle.trim(),
        date: eventDate.trim(),
        category: eventCategory.trim() || 'School Event',
        summary: eventSummary.trim(),
        imageSrc: eventImageSrc,
        imageAlt: eventTitle.trim(),
      };
      nextEvents = [newItem, ...mediaState.events];
      await persistRemote(
        { ...mediaState, events: nextEvents },
        'New school event published.'
      );
    }
    resetEventForm();
  };

  const handleDeleteEvent = async (id: string) => {
    const nextEvents = mediaState.events.filter((ev) => ev.id !== id);
    await persistRemote({ ...mediaState, events: nextEvents }, 'Event removed.');
    if (editingEventId === id) resetEventForm();
  };

  const handleUpdateKeyDate = (
    id: string,
    field: keyof EditableKeyDate,
    value: string
  ) => {
    const nextDates = mediaState.keyDates.map((kd) =>
      kd.id === id ? { ...kd, [field]: value } : kd
    );
    setMediaState({ ...mediaState, keyDates: nextDates });
  };

  const handleSaveKeyDates = async () => {
    await persistRemote(mediaState, 'Key dates saved.');
  };

  const handleAddKeyDate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDateLabel.trim() || !newDateValue.trim()) {
      setErrorBanner('Enter both a key date title and date.');
      return;
    }
    const nextDates: EditableKeyDate[] = [
      ...mediaState.keyDates,
      {
        id: `kd-${Date.now()}`,
        label: newDateLabel.trim(),
        date: newDateValue.trim(),
      },
    ];
    await persistRemote({ ...mediaState, keyDates: nextDates }, 'Key date added.');
    setNewDateLabel('');
    setNewDateValue('');
  };

  const handleDeleteKeyDate = async (id: string) => {
    const nextDates = mediaState.keyDates.filter((kd) => kd.id !== id);
    await persistRemote({ ...mediaState, keyDates: nextDates }, 'Key date removed.');
  };

  const handleGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError(null);
    try {
      const dataUrl = await compressImageFile(file, 1200);
      setPhotoSrc(dataUrl);
    } catch {
      setPhotoError('Please choose a valid JPG, PNG, or WebP photo.');
    }
  };

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoSrc.trim()) {
      setPhotoError('Upload a photo or paste an image link first.');
      return;
    }
    const newSlot: ImageSlot = {
      src: photoSrc.trim(),
      alt: photoCaption.trim() || 'Royal Metropolis Academy campus photo',
      caption: photoCaption.trim() || 'Campus Moment',
    };
    await persistRemote(
      { ...mediaState, gallery: [newSlot, ...mediaState.gallery] },
      'Photo added to campus gallery.'
    );
    setPhotoCaption('');
    setPhotoSrc('');
    setPhotoError(null);
  };

  const handleDeletePhoto = async (index: number) => {
    const nextGallery = mediaState.gallery.filter((_, idx) => idx !== index);
    await persistRemote(
      { ...mediaState, gallery: nextGallery },
      'Photo removed from gallery.'
    );
  };

  const handleResetAll = async () => {
    if (!authToken) return;
    try {
      const fresh = await resetSchoolMediaStateRemote(authToken);
      setMediaState(fresh);
      resetEventForm();
      showToast('Restored default school events and photos.');
    } catch (err) {
      setErrorBanner(
        err instanceof Error ? err.message : 'Unable to reset defaults.'
      );
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(145deg,#3A101C_0%,#6B1D2F_52%,#23272E_100%)] text-[#1E2228] flex flex-col">
      {/* Floating Rounded Portal Header */}
      <div className="sticky top-0 z-30 px-4 sm:px-6 lg:px-8 pt-4">
        <header className="max-w-6xl mx-auto rounded-3xl bg-white/95 backdrop-blur-md border border-white/60 shadow-[0_14px_38px_-14px_rgba(20,8,12,0.45)]">
          <div className="px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={SCHOOL_CONFIG.images.crest.src}
                alt={SCHOOL_CONFIG.images.crest.alt}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full bg-white p-0.5 border border-[#E2D6D9] object-contain shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#6B1D2F] truncate">
                  {SCHOOL_CONFIG.identity.name} · Separate Portal
                </p>
                <h1 className="font-display text-base sm:text-lg font-bold text-[#23272E] truncate">
                  Admin & Developer Portal
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href="/"
                className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full border border-[#D8DDE3] bg-[#F8F5F6] text-xs font-semibold text-[#6B1D2F] hover:bg-[#EFE6E9] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Public Site</span>
              </a>

              {authToken && (
                <>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full border border-[#D8DDE3] bg-[#F8F9FB] text-xs font-semibold text-[#3A3F47] hover:text-[#23272E] hover:bg-[#ECEEF0] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Reset Defaults</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-full border border-[#F0CACA] bg-[#FFF5F5] text-xs font-semibold text-[#B71C1C] hover:bg-[#FDECEC] transition-colors cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Sign Out</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </header>
      </div>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {!authToken ? (
          <div className="max-w-md mx-auto rounded-[2rem] bg-white border border-white/60 p-7 sm:p-9 shadow-[0_24px_60px_-18px_rgba(15,6,9,0.5)]">
            <div className="w-12 h-12 rounded-full bg-[#1F5E46] text-white flex items-center justify-center mb-5 shadow-md">
              {needsSetup ? (
                <KeyRound className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Lock className="w-6 h-6" aria-hidden="true" />
              )}
            </div>

            <h2 className="font-display text-2xl font-bold text-[#23272E]">
              {needsSetup
                ? 'Set Admin & Developer Passcode'
                : 'Authorized Staff Sign-In'}
            </h2>

            <div className="mt-4 rounded-2xl bg-[#F8F3F5] border border-[#E6D5DA] p-4 text-xs sm:text-sm leading-relaxed text-[#3A3F47]">
              <p className="font-bold text-[#23272E] flex items-center gap-1.5 mb-1">
                <ShieldCheck
                  className="w-4 h-4 text-[#6B1D2F]"
                  aria-hidden="true"
                />
                <span>Authorized Access Directive</span>
              </p>
              <p>
                Only an authorized School Admin using the official school email (
                <strong className="text-[#6B1D2F]">
                  {SCHOOL_CONFIG.contact.email}
                </strong>
                ) or the registered Developer account may sign in here to add or
                edit school events, key dates, and campus photos.
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-[#23272E] mb-1.5"
                >
                  Authorized Email Address
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder={SCHOOL_CONFIG.contact.email}
                  className={dashboardInputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold text-[#23272E] mb-1.5"
                >
                  {needsSetup ? 'Create Passcode (min 8 characters)' : 'Passcode'}
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  autoComplete={needsSetup ? 'new-password' : 'current-password'}
                  value={loginPasscode}
                  onChange={(e) => setLoginPasscode(e.target.value)}
                  placeholder="Enter passcode"
                  className={dashboardInputClass}
                />
              </div>

              {needsSetup && (
                <div>
                  <label
                    htmlFor="admin-passcode-confirm"
                    className="block text-xs font-semibold text-[#23272E] mb-1.5"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-passcode-confirm"
                    type="password"
                    required
                    autoComplete="new-password"
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="Re-enter passcode"
                    className={dashboardInputClass}
                  />
                </div>
              )}

              {authError && (
                <p role="alert" className="text-xs font-medium text-[#C62828]">
                  {authError}
                </p>
              )}

              <Button
                type="submit"
                variant="primary-green"
                className="w-full"
                disabled={authLoading}
              >
                {authLoading
                  ? 'Verifying...'
                  : needsSetup
                  ? 'Claim Access & Sign In'
                  : 'Sign In to Manage Events'}
              </Button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {authUser && (
              <div className="rounded-3xl bg-white/12 backdrop-blur-md border border-white/20 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-white shadow-sm">
                <span>
                  Signed in as <strong className="text-[#F2D3A0]">{authUser.role}</strong> ·{' '}
                  <span className="font-semibold text-white">
                    {authUser.email}
                  </span>
                </span>
                <span className="text-xs text-white/80">
                  Changes publish immediately to the public website.
                </span>
              </div>
            )}

            {/* Navigation Tabs */}
            <nav
              aria-label="Portal management tabs"
              className="flex flex-wrap items-center gap-2.5"
            >
              {(
                [
                  {
                    id: 'events',
                    label: `School Events (${mediaState.events.length})`,
                    icon: Newspaper,
                  },
                  {
                    id: 'dates',
                    label: `Key Dates (${mediaState.keyDates.length})`,
                    icon: Calendar,
                  },
                  {
                    id: 'photos',
                    label: `Campus Photos (${mediaState.gallery.length})`,
                    icon: ImagePlus,
                  },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      'inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer',
                      active
                        ? 'bg-[#1F5E46] text-white border border-white/30 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.45)]'
                        : 'bg-white/15 backdrop-blur-sm border border-white/25 text-white hover:bg-white/25',
                    ].join(' ')}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>

            {statusMessage && (
              <div
                role="status"
                className="rounded-2xl bg-[#EAF3EF] border border-[#1F5E46]/40 px-5 py-3 text-sm font-semibold text-[#174835] shadow-sm"
              >
                {statusMessage}
              </div>
            )}

            {errorBanner && (
              <div
                role="alert"
                className="rounded-2xl bg-[#FFF5F5] border border-[#E6C5C5] px-5 py-3 text-sm font-semibold text-[#B71C1C] shadow-sm"
              >
                {errorBanner}
              </div>
            )}

            {/* TAB 1: SCHOOL EVENTS */}
            {activeTab === 'events' && (
              <div className="grid lg:grid-cols-12 gap-7 items-start">
                <form
                  onSubmit={handleSaveEvent}
                  className="lg:col-span-5 rounded-3xl bg-white border border-white/60 p-6 sm:p-7 space-y-4 shadow-[0_18px_45px_-16px_rgba(15,6,9,0.42)]"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#23272E] flex items-center gap-2">
                      <CalendarPlus
                        className="w-4 h-4 text-[#8C253D]"
                        aria-hidden="true"
                      />
                      <span>
                        {editingEventId
                          ? 'Edit School Event'
                          : 'Add New School Event'}
                      </span>
                    </h2>
                    {editingEventId && (
                      <button
                        type="button"
                        onClick={resetEventForm}
                        className="text-xs font-semibold text-[#6B1D2F] hover:underline cursor-pointer"
                      >
                        Cancel edit
                      </button>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ev-title"
                      className="block text-xs font-semibold text-[#23272E] mb-1"
                    >
                      Event Title *
                    </label>
                    <input
                      id="ev-title"
                      type="text"
                      value={eventTitle}
                      onChange={(e) => setEventTitle(e.target.value)}
                      placeholder="e.g. Science & Innovation Day"
                      className={dashboardInputClass}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="ev-date"
                        className="block text-xs font-semibold text-[#23272E] mb-1"
                      >
                        Event Date *
                      </label>
                      <input
                        id="ev-date"
                        type="text"
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        placeholder="e.g. 22 March 2027"
                        className={dashboardInputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ev-cat"
                        className="block text-xs font-semibold text-[#23272E] mb-1"
                      >
                        Category
                      </label>
                      <input
                        id="ev-cat"
                        type="text"
                        value={eventCategory}
                        onChange={(e) => setEventCategory(e.target.value)}
                        placeholder="e.g. Term Calendar, Sports, Academic"
                        className={dashboardInputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="ev-img-preset"
                      className="block text-xs font-semibold text-[#23272E] mb-1"
                    >
                      Select Campus Photo
                    </label>
                    <select
                      id="ev-img-preset"
                      value={
                        PRESET_IMAGES.some((p) => p.src === eventImageSrc)
                          ? eventImageSrc
                          : 'custom'
                      }
                      onChange={(e) => {
                        if (e.target.value !== 'custom') {
                          setEventImageSrc(e.target.value);
                        }
                      }}
                      className={dashboardInputClass}
                    >
                      {PRESET_IMAGES.map((preset) => (
                        <option key={preset.src} value={preset.src}>
                          {preset.label}
                        </option>
                      ))}
                      {!PRESET_IMAGES.some((p) => p.src === eventImageSrc) && (
                        <option value="custom">Uploaded custom photo</option>
                      )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ev-summary"
                      className="block text-xs font-semibold text-[#23272E] mb-1"
                    >
                      Short Description *
                    </label>
                    <textarea
                      id="ev-summary"
                      rows={3}
                      value={eventSummary}
                      onChange={(e) => setEventSummary(e.target.value)}
                      placeholder="Brief summary for parents..."
                      className={dashboardInputClass}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <label className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-full border border-[#D8DDE3] bg-[#F8F3F5] text-xs font-semibold text-[#6B1D2F] hover:border-[#6B1D2F] hover:bg-[#EFE6E9] transition-colors cursor-pointer">
                      <ImagePlus className="w-4 h-4" aria-hidden="true" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleEventImageUpload}
                        className="sr-only"
                      />
                    </label>

                    <Button type="submit" variant="primary-green" size="sm">
                      {editingEventId ? 'Save Changes' : 'Add Event'}
                    </Button>
                  </div>
                </form>

                <div className="lg:col-span-7 space-y-3.5">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#F2D3A0] px-1">
                    Published Events
                  </h2>
                  {mediaState.events.map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-3xl bg-white border border-white/60 p-4 flex items-start gap-4 shadow-[0_14px_34px_-14px_rgba(15,6,9,0.38)]"
                    >
                      <img
                        src={ev.imageSrc}
                        alt={ev.imageAlt}
                        className="w-24 h-20 rounded-2xl object-cover shrink-0 border border-[#E6D5DA]"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#6B1D2F]">
                          {ev.category} · {ev.date}
                        </p>
                        <h3 className="font-display font-bold text-[#23272E] text-base">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-[#464C55] line-clamp-2 mt-1">
                          {ev.summary}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleStartEditEvent(ev)}
                          aria-label={`Edit ${ev.title}`}
                          className="w-9 h-9 rounded-full flex items-center justify-center text-[#6B1D2F] hover:bg-[#F3E9EC] transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteEvent(ev.id)}
                          aria-label={`Delete ${ev.title}`}
                          className="w-9 h-9 rounded-full flex items-center justify-center text-[#B71C1C] hover:bg-[#FFF5F5] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 2: KEY DATES */}
            {activeTab === 'dates' && (
              <div className="grid lg:grid-cols-12 gap-7 items-start">
                <div className="lg:col-span-7 rounded-3xl bg-white border border-white/60 p-6 sm:p-7 space-y-4 shadow-[0_18px_45px_-16px_rgba(15,6,9,0.42)]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-lg font-bold text-[#23272E]">
                      Edit Key School Dates
                    </h2>
                    <Button
                      type="button"
                      variant="primary-green"
                      size="sm"
                      onClick={handleSaveKeyDates}
                    >
                      Save Key Dates
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {mediaState.keyDates.map((kd) => (
                      <div
                        key={kd.id}
                        className="grid sm:grid-cols-12 gap-2.5 items-center"
                      >
                        <input
                          type="text"
                          aria-label="Key date label"
                          value={kd.label}
                          onChange={(e) =>
                            handleUpdateKeyDate(kd.id, 'label', e.target.value)
                          }
                          className={`${dashboardInputClass} sm:col-span-6`}
                        />
                        <input
                          type="text"
                          aria-label="Key date value"
                          value={kd.date}
                          onChange={(e) =>
                            handleUpdateKeyDate(kd.id, 'date', e.target.value)
                          }
                          className={`${dashboardInputClass} sm:col-span-5`}
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteKeyDate(kd.id)}
                          aria-label={`Remove ${kd.label}`}
                          className="sm:col-span-1 w-10 h-10 rounded-full flex items-center justify-center text-[#B71C1C] hover:bg-[#FFF5F5] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleAddKeyDate}
                  className="lg:col-span-5 rounded-3xl bg-white border border-white/60 p-6 sm:p-7 space-y-4 shadow-[0_18px_45px_-16px_rgba(15,6,9,0.42)]"
                >
                  <h2 className="font-display text-lg font-bold text-[#23272E]">
                    Add Another Key Date
                  </h2>
                  <input
                    type="text"
                    value={newDateLabel}
                    onChange={(e) => setNewDateLabel(e.target.value)}
                    placeholder="e.g. Mid-Term Closing"
                    className={dashboardInputClass}
                  />
                  <input
                    type="text"
                    value={newDateValue}
                    onChange={(e) => setNewDateValue(e.target.value)}
                    placeholder="e.g. 26 February 2027"
                    className={dashboardInputClass}
                  />
                  <Button type="submit" variant="primary-green" size="sm">
                    Add Key Date
                  </Button>
                </form>
              </div>
            )}

            {/* TAB 3: CAMPUS PHOTOS */}
            {activeTab === 'photos' && (
              <div className="space-y-7">
                <form
                  onSubmit={handleAddPhoto}
                  className="rounded-3xl bg-white border border-white/60 p-6 sm:p-7 space-y-4 shadow-[0_18px_45px_-16px_rgba(15,6,9,0.42)]"
                >
                  <h2 className="font-display text-lg font-bold text-[#23272E]">
                    Add Photo to Campus Gallery
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="photo-caption"
                        className="block text-xs font-semibold text-[#23272E] mb-1"
                      >
                        Photo Caption
                      </label>
                      <input
                        id="photo-caption"
                        type="text"
                        value={photoCaption}
                        onChange={(e) => setPhotoCaption(e.target.value)}
                        placeholder="e.g. Sports Day Finals"
                        className={dashboardInputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="photo-url"
                        className="block text-xs font-semibold text-[#23272E] mb-1"
                      >
                        Upload Image File or Paste URL
                      </label>
                      <div className="flex items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[#6B1D2F]/25 bg-[#F8F3F5] text-xs font-semibold text-[#6B1D2F] hover:bg-[#EFE6E9] transition-colors cursor-pointer shrink-0">
                          <ImagePlus className="w-4 h-4" aria-hidden="true" />
                          <span>Choose Photo</span>
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleGalleryUpload}
                            className="sr-only"
                          />
                        </label>
                        <input
                          id="photo-url"
                          type="text"
                          value={
                            photoSrc.startsWith('data:')
                              ? 'Image ready to add'
                              : photoSrc
                          }
                          onChange={(e) => setPhotoSrc(e.target.value)}
                          placeholder="or paste image URL"
                          className={dashboardInputClass}
                        />
                      </div>
                    </div>
                  </div>

                  {photoError && (
                    <p role="alert" className="text-xs font-medium text-[#C62828]">
                      {photoError}
                    </p>
                  )}

                  <Button type="submit" variant="primary-green" size="sm">
                    Add Photo to Gallery
                  </Button>
                </form>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {mediaState.gallery.map((slot, index) => (
                    <div
                      key={`${slot.src.slice(0, 30)}-${index}`}
                      className="rounded-3xl overflow-hidden border border-white/60 bg-white shadow-[0_14px_34px_-14px_rgba(15,6,9,0.38)]"
                    >
                      <img
                        src={slot.src}
                        alt={slot.alt}
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#23272E] truncate">
                          {slot.caption || 'Campus Photo'}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeletePhoto(index)}
                          aria-label={`Remove ${slot.caption || 'photo'}`}
                          className="w-8 h-8 rounded-full flex items-center justify-center text-[#B71C1C] hover:bg-[#FFF5F5] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
