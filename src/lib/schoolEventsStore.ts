import { SCHOOL_CONFIG, type ImageSlot } from '@/src/config/schoolConfig';

export interface EditableEventItem {
  id: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
}

export interface EditableKeyDate {
  id: string;
  label: string;
  date: string;
}

export interface SchoolMediaState {
  events: EditableEventItem[];
  keyDates: EditableKeyDate[];
  gallery: ImageSlot[];
}

export interface AdminUser {
  email: string;
  role: 'School Admin' | 'Developer';
}

export function getDefaultSchoolMediaState(): SchoolMediaState {
  return {
    events: SCHOOL_CONFIG.news.articles.map((article) => {
      const slot =
        SCHOOL_CONFIG.images.newsEvents[article.imageIndex] ??
        SCHOOL_CONFIG.images.newsEvents[0];
      return {
        id: article.id,
        date: article.date,
        category: article.category,
        title: article.title,
        summary: article.summary,
        imageSrc: slot.src,
        imageAlt: slot.alt,
      };
    }),
    keyDates: SCHOOL_CONFIG.news.keyDates.map((kd, idx) => ({
      id: `kd-${idx}`,
      label: kd.label,
      date: kd.date,
    })),
    gallery: [...SCHOOL_CONFIG.images.gallery],
  };
}

export async function fetchSchoolMediaState(): Promise<SchoolMediaState> {
  try {
    const res = await fetch('/api/school-media');
    if (!res.ok) return getDefaultSchoolMediaState();
    const data = (await res.json()) as Partial<SchoolMediaState>;
    const defaults = getDefaultSchoolMediaState();
    return {
      events: Array.isArray(data.events) ? data.events : defaults.events,
      keyDates: Array.isArray(data.keyDates) ? data.keyDates : defaults.keyDates,
      gallery: Array.isArray(data.gallery) ? data.gallery : defaults.gallery,
    };
  } catch {
    return getDefaultSchoolMediaState();
  }
}

export async function saveSchoolMediaStateRemote(
  state: SchoolMediaState,
  token: string
): Promise<SchoolMediaState> {
  const res = await fetch('/api/school-media', {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(state),
  });
  const data = (await res.json().catch(() => ({}))) as Partial<SchoolMediaState> & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data?.error || 'Could not save changes.');
  }
  return data as SchoolMediaState;
}

export async function resetSchoolMediaStateRemote(
  token: string
): Promise<SchoolMediaState> {
  const res = await fetch('/api/school-media/reset', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const data = (await res.json().catch(() => ({}))) as Partial<SchoolMediaState> & {
    error?: string;
  };
  if (!res.ok) {
    throw new Error(data?.error || 'Could not reset defaults.');
  }
  return data as SchoolMediaState;
}

export async function fetchAuthStatus(): Promise<{ needsSetup: boolean }> {
  const res = await fetch('/api/auth/status');
  if (!res.ok) return { needsSetup: false };
  return (await res.json().catch(() => ({ needsSetup: false }))) as {
    needsSetup: boolean;
  };
}

export async function setupAdminPasscode(
  email: string,
  passcode: string
): Promise<{ token: string; user: AdminUser }> {
  const res = await fetch('/api/auth/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, passcode }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    user?: AdminUser;
    error?: string;
  };
  if (!res.ok || !data.token || !data.user) {
    throw new Error(data?.error || 'Setup failed.');
  }
  return { token: data.token, user: data.user };
}

export async function loginAdmin(
  email: string,
  passcode: string
): Promise<{ token: string; user: AdminUser }> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, passcode }),
  });
  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    user?: AdminUser;
    error?: string;
  };
  if (!res.ok || !data.token || !data.user) {
    throw new Error(data?.error || 'Sign-in failed.');
  }
  return { token: data.token, user: data.user };
}

/**
 * Compresses an uploaded image file on an offscreen canvas so photos
 * uploaded from a phone or computer stay fast and lean.
 */
export function compressImageFile(file: File, maxDimension = 1200): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read selected image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
