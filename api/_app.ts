import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response, type NextFunction } from 'express';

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

export interface GallerySlot {
  src: string;
  alt: string;
  caption?: string;
}

export interface SchoolMediaState {
  events: EditableEventItem[];
  keyDates: EditableKeyDate[];
  gallery: GallerySlot[];
}

export interface AuthenticatedAdmin {
  email: string;
  role: 'School Admin' | 'Developer';
}

interface StoredCredential {
  salt: string;
  hash: string;
  claimedBy: string;
  claimedAt: string;
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR =
  process.env.VERCEL === '1'
    ? path.join(os.tmpdir(), 'royal-metropolis-data')
    : path.resolve(process.cwd(), '.data');
const MEDIA_FILE = path.resolve(DATA_DIR, 'school-media.json');
const CREDENTIAL_FILE = path.resolve(DATA_DIR, 'admin-credential.json');

// Strict allowlist: only the school email and developer email can authenticate & edit events
const AUTHORIZED_ACCOUNTS: Record<string, 'School Admin' | 'Developer'> = {
  'royalmetropolis68@gmail.com': 'School Admin',
  'shulehub0@gmail.com': 'Developer',
};

const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;

export const DEFAULT_MEDIA_STATE: SchoolMediaState = {
  events: [
    {
      id: 'n1',
      date: '6–7 January 2027',
      category: 'Term Calendar',
      title: 'Term One Opening & Learner Reporting',
      summary:
        'Boarding scholars report on Wednesday 6 January 2027, followed by Day Scholars on Thursday 7 January 2027.',
      imageSrc: '/assets/aistudio/enhanced_hero_students.jpg',
      imageAlt: 'Royal Metropolis School learners welcoming families on campus',
    },
    {
      id: 'n2',
      date: '20 November 2026',
      category: 'Admissions',
      title: 'Junior School & Boarding Intake Assessments',
      summary:
        'Prospective families for PP1 through Grade 9 may now reserve assessment slots for the 2027 academic year.',
      imageSrc: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.38.59_PM_42780f40.jpeg',
      imageAlt: 'Junior School learners in uniform standing with their teacher in the campus courtyard',
    },
    {
      id: 'n3',
      date: '10 December 2026',
      category: 'Transport',
      title: 'Expanded School Bus Routes for Term One',
      summary:
        'Updated morning and evening pickup timetables are available through the School Manager’s office.',
      imageSrc: '/assets/aistudio/enhanced_school_bus.jpg',
      imageAlt: 'Royal Metropolis School bus serving Konate and surrounding routes',
    },
  ],
  keyDates: [
    { id: 'kd-0', label: 'Term One Opening (Boarders)', date: '6 January 2027' },
    { id: 'kd-1', label: 'Term One Opening (Day Scholars)', date: '7 January 2027' },
  ],
  gallery: [
    {
      src: '/assets/aistudio/enhanced_hero_students.jpg',
      alt: 'Learners assembled across campus balconies',
      caption: 'Morning Campus Community',
    },
    {
      src: '/assets/aistudio/enhanced_ict_lab.jpg',
      alt: 'Modern computer laboratory with rows of desktop monitors',
      caption: 'Modern ICT Centre',
    },
    {
      src: '/assets/aistudio/enhanced_school_bus.jpg',
      alt: 'Royal Metropolis School yellow Isuzu school bus',
      caption: 'Safe Daily School Transport',
    },
    {
      src: '/assets/aistudio/enhanced_prefects_scouts.jpg',
      alt: 'Students in uniform and scouting regalia',
      caption: 'Discipline & Pride',
    },
    {
      src: '/assets/aistudio/enhanced_boarding_dorm.jpg',
      alt: 'Boarding dormitory interior',
      caption: 'Clean Boarding Residences',
    },
    {
      src: '/assets/aistudio/enhanced_atrium_assembly.jpg',
      alt: 'Upward architectural view of learners along four courtyard levels',
      caption: 'Four-Storey Academic Wing',
    },
    {
      src: '/assets/aistudio/enhanced_ict_students.jpg',
      alt: 'Learners engaged in computer practicals',
      caption: 'Practical Digital Skills',
    },
    {
      src: '/assets/aistudio/enhanced_faculty_team.jpg',
      alt: 'Royal Metropolis School staff team in matching red shirts',
      caption: 'United Faculty Team',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.38.59_PM_42780f40.jpeg',
      alt: 'Junior School boys in grey school uniforms standing with their educator in the courtyard',
      caption: 'Junior School Mentorship',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.01_PM__2__4bbb255b.jpeg',
      alt: 'Graduates seated under ceremony tents during the Graduation Ceremony',
      caption: 'Graduation Ceremony',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.02_PM__1__05cc354e.jpeg',
      alt: 'Graduating class walking in procession with teachers on campus lawn',
      caption: 'Graduation Procession',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-11-30_at_8.39.02_PM_1f2c5a2b.jpeg',
      alt: 'Pre-Primary graduates seated under festive tents with school faculty',
      caption: 'Celebrating Young Achievers',
    },
    {
      src: '/assets/aistudio/enhanced_bus_fleet.jpg',
      alt: 'Four school buses ready for departure',
      caption: 'Regional Bus Routes',
    },
  ],
};

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readConfinedJson<T>(filePath: string): T | null {
  if (!filePath.startsWith(DATA_DIR + path.sep)) return null;
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8')) as T;
  } catch {
    return null;
  }
}

function writeConfinedJson(filePath: string, value: unknown): void {
  if (!filePath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), 'utf8');
}

function loadMediaState(): SchoolMediaState {
  const saved = readConfinedJson<SchoolMediaState>(MEDIA_FILE);
  if (
    saved &&
    Array.isArray(saved.events) &&
    Array.isArray(saved.keyDates) &&
    Array.isArray(saved.gallery)
  ) {
    return saved;
  }
  return structuredClone(DEFAULT_MEDIA_STATE);
}

function isSafeImageSrc(src: unknown): src is string {
  if (typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed || trimmed.length > 2_500_000) return false;
  if (/^\/assets\/[A-Za-z0-9/_.-]+$/.test(trimmed)) return true;
  if (/^https?:\/\/.+/i.test(trimmed)) return true;
  if (/^data:image\/(jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed)) {
    return true;
  }
  return false;
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function validateAndSanitizeMediaState(body: unknown): SchoolMediaState | null {
  if (!body || typeof body !== 'object') return null;
  const raw = body as Record<string, unknown>;
  if (
    !Array.isArray(raw.events) ||
    !Array.isArray(raw.keyDates) ||
    !Array.isArray(raw.gallery)
  ) {
    return null;
  }

  const events: EditableEventItem[] = [];
  for (const item of raw.events.slice(0, 30)) {
    if (!item || typeof item !== 'object') return null;
    const ev = item as Record<string, unknown>;
    const id = sanitizeText(ev.id, 64);
    const title = sanitizeText(ev.title, 160);
    const date = sanitizeText(ev.date, 80);
    const category = sanitizeText(ev.category, 60) || 'School Event';
    const summary = sanitizeText(ev.summary, 500);
    if (!id || !title || !date || !summary || !isSafeImageSrc(ev.imageSrc)) {
      return null;
    }
    const imageAlt = sanitizeText(ev.imageAlt, 200) || title;
    events.push({
      id,
      date,
      category,
      title,
      summary,
      imageSrc: ev.imageSrc.trim(),
      imageAlt,
    });
  }

  const keyDates: EditableKeyDate[] = [];
  for (const item of raw.keyDates.slice(0, 25)) {
    if (!item || typeof item !== 'object') return null;
    const kd = item as Record<string, unknown>;
    const id = sanitizeText(kd.id, 64);
    const label = sanitizeText(kd.label, 120);
    const date = sanitizeText(kd.date, 80);
    if (!id || !label || !date) return null;
    keyDates.push({ id, label, date });
  }

  const gallery: GallerySlot[] = [];
  for (const item of raw.gallery.slice(0, 40)) {
    if (!item || typeof item !== 'object') return null;
    const slot = item as Record<string, unknown>;
    if (!isSafeImageSrc(slot.src)) return null;
    const alt = sanitizeText(slot.alt, 200) || 'Royal Metropolis School photo';
    const caption = sanitizeText(slot.caption, 120);
    gallery.push({
      src: slot.src.trim(),
      alt,
      caption: caption || undefined,
    });
  }

  return { events, keyDates, gallery };
}

function hashPasscode(passcode: string, saltHex: string): Buffer {
  return crypto.scryptSync(passcode, saltHex, 64);
}

function verifyEnvPasscode(candidate: string, configured: string): boolean {
  const salt = 'rm-env-passcode-v1';
  const a = hashPasscode(candidate, salt);
  const b = hashPasscode(configured, salt);
  return crypto.timingSafeEqual(a, b);
}

function verifyStoredPasscode(
  candidate: string,
  stored: StoredCredential
): boolean {
  const candidateBuf = hashPasscode(candidate, stored.salt);
  const storedBuf = Buffer.from(stored.hash, 'hex');
  if (candidateBuf.length !== storedBuf.length) return false;
  return crypto.timingSafeEqual(candidateBuf, storedBuf);
}

function createSessionToken(user: AuthenticatedAdmin): string {
  const payload = {
    email: user.email,
    role: user.role,
    exp: Date.now() + SESSION_TTL_MS,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token: string): AuthenticatedAdmin | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(encoded)
    .digest('base64url');

  const a = Buffer.from(providedSig, 'utf8');
  const b = Buffer.from(expectedSig, 'utf8');
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, 'base64url').toString('utf8')
    ) as { email?: string; role?: string; exp?: number };
    if (!parsed.email || !parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    const normalizedEmail = parsed.email.toLowerCase();
    const role = AUTHORIZED_ACCOUNTS[normalizedEmail];
    if (!role) return null;
    return { email: normalizedEmail, role };
  } catch {
    return null;
  }
}

interface AuthedRequest extends Request {
  adminUser?: AuthenticatedAdmin;
}

function requireAdminOrDeveloper(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({
      error:
        'Authentication required. Only the School Admin or Developer may modify events.',
    });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const user = verifySessionToken(token);
  if (!user) {
    res.status(401).json({
      error: 'Session expired or unauthorized. Please sign in again.',
    });
    return;
  }
  req.adminUser = user;
  next();
}

function resolveFeePdfPath(): string | null {
  const pdfName = 'RMA_Fee_Structures_2027_final_2_2922a24c.pdf';
  const candidates = [
    path.resolve(process.cwd(), 'public/assets/aistudio', pdfName),
    path.resolve(process.cwd(), 'dist/assets/aistudio', pdfName),
    path.resolve(__dirname, '../public/assets/aistudio', pdfName),
    path.resolve(__dirname, '../dist/assets/aistudio', pdfName),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  return null;
}

export function createApiApp(): express.Express {
  const app = express();
  app.use(express.json({ limit: '6mb' }));

  app.get('/api/auth/status', (_req: Request, res: Response) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const stored = readConfinedJson<StoredCredential>(CREDENTIAL_FILE);
    res.json({
      needsSetup: !envConfigured && !stored,
    });
  });

  app.post('/api/auth/setup', (req: Request, res: Response) => {
    const envConfigured = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const existing = readConfinedJson<StoredCredential>(CREDENTIAL_FILE);
    if (envConfigured || existing) {
      res.status(403).json({
        error: 'Admin access is already configured. Please sign in instead.',
      });
      return;
    }

    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';

    const role = AUTHORIZED_ACCOUNTS[email];
    if (!role) {
      res.status(403).json({
        error:
          'Only the authorized school email (royalmetropolis68@gmail.com) or developer email (shulehub0@gmail.com) may claim admin access.',
      });
      return;
    }

    if (passcode.length < 8) {
      res.status(400).json({
        error: 'Choose a passcode of at least 8 characters.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hash = hashPasscode(passcode, salt).toString('hex');
    writeConfinedJson(CREDENTIAL_FILE, {
      salt,
      hash,
      claimedBy: email,
      claimedAt: new Date().toISOString(),
    } satisfies StoredCredential);

    const user: AuthenticatedAdmin = { email, role };
    const token = createSessionToken(user);
    res.status(201).json({ token, user });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';

    const role = AUTHORIZED_ACCOUNTS[email];
    if (!role) {
      res.status(403).json({
        error:
          'Access restricted. Only the authorized school email or developer account can edit events.',
      });
      return;
    }

    const envPasscode = process.env.ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      if (!verifyEnvPasscode(passcode, envPasscode)) {
        res.status(401).json({ error: 'Invalid login credentials.' });
        return;
      }
    } else {
      const stored = readConfinedJson<StoredCredential>(CREDENTIAL_FILE);
      if (!stored) {
        res.status(409).json({
          error: 'No passcode has been configured yet. Complete first-time setup.',
        });
        return;
      }
      if (!verifyStoredPasscode(passcode, stored)) {
        res.status(401).json({ error: 'Invalid login credentials.' });
        return;
      }
    }

    const user: AuthenticatedAdmin = { email, role };
    const token = createSessionToken(user);
    res.json({ token, user });
  });

  app.get('/api/auth/me', requireAdminOrDeveloper, (req: AuthedRequest, res: Response) => {
    res.json({ user: req.adminUser });
  });

  app.get('/api/school-media', (_req: Request, res: Response) => {
    res.json(loadMediaState());
  });

  app.put(
    '/api/school-media',
    requireAdminOrDeveloper,
    (req: AuthedRequest, res: Response) => {
      const sanitized = validateAndSanitizeMediaState(req.body);
      if (!sanitized) {
        res.status(400).json({ error: 'Invalid event, date, or photo payload.' });
        return;
      }
      writeConfinedJson(MEDIA_FILE, sanitized);
      res.json(sanitized);
    }
  );

  app.post(
    '/api/school-media/reset',
    requireAdminOrDeveloper,
    (_req: AuthedRequest, res: Response) => {
      const fresh = structuredClone(DEFAULT_MEDIA_STATE);
      writeConfinedJson(MEDIA_FILE, fresh);
      res.json(fresh);
    }
  );

  app.get('/api/fee-structure-pdf', (req: Request, res: Response) => {
    const pdfFile = resolveFeePdfPath();
    if (!pdfFile) {
      res.status(404).json({ error: 'Fee structure PDF not found.' });
      return;
    }
    const isDownload = req.query.download === '1';
    res.sendFile(path.resolve(pdfFile), {
      headers: {
        'Content-Type': 'application/pdf',
        'Cache-Control': 'public, max-age=3600',
        'Content-Disposition': `${isDownload ? 'attachment' : 'inline'}; filename="Royal_Metropolis_Fee_Structure_2027.pdf"`,
      },
    });
  });

  return app;
}
