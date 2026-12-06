import { createClient } from '@supabase/supabase-js';
import { SchoolContent } from './types';
import { defaultSchoolContent } from './data/defaultContent';

// Helper to safely fetch environment variables in both Node and browser environments
const getEnv = (key: string): string => {
  if (typeof window !== 'undefined' && (window as any).env && (window as any).env[key]) {
    return (window as any).env[key];
  }
  // Try import.meta.env for Vite
  try {
    const val = (import.meta as any).env?.[key];
    if (val) return val;
  } catch (e) {}
  // Try process.env for Node/Express
  try {
    const val = process.env[key];
    if (val) return val;
  } catch (e) {}
  return '';
};

const supabaseUrl = getEnv('VITE_SUPABASE_URL') || getEnv('SUPABASE_URL');
const supabaseAnonKey = getEnv('VITE_SUPABASE_ANON_KEY') || getEnv('SUPABASE_ANON_KEY');

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured && typeof window !== 'undefined') {
  console.warn(
    "⚠️ Supabase is not fully configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your secrets/environment variables."
  );
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      }
    })
  : null;

// Auth Helper Functions (MODIFIED: Using custom admin_accounts table instead of Supabase Auth)
export const verifyAdminLogin = async (username: string, password: string): Promise<string | null> => {
  if (!isSupabaseConfigured) {
    throw new Error('Supabase is not configured. Please set your credentials in the Secrets panel.');
  }

  try {
    const { data, error } = await supabase!
      .from('admin_accounts')
      .select('id, username')
      .eq('username', username)
      .eq('password', password)
      .maybeSingle();

    if (error || !data) {
      console.warn("Invalid login attempt:", username);
      return null;
    }

    // After success, we store a session flag in localStorage
    localStorage.setItem('admin_session_id', data.id);
    return data.id;
  } catch (err) {
    console.error("Login check failed:", err);
    return null;
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  throw new Error('Feature disabled. Use Username & Password login.');
};

export const signUpWithEmail = async (email: string, password: string) => {
  throw new Error('Feature disabled.');
};

export const loginWithGoogle = async () => {
  throw new Error('Google Login disabled. Use Username & Password login.');
};

export const logoutUser = async () => {
  localStorage.removeItem('admin_session_id');
  window.location.reload();
};

export const onSupabaseAuthStateChange = (callback: (userId: string | null) => void) => {
  // We use our own session tracking now via localStorage
  const sessionId = localStorage.getItem('admin_session_id');
  callback(sessionId);
  
  return () => {};
};

// Helper for error handling
export const handleSupabaseError = (error: any, operation: string) => {
  console.error(`Supabase Error [${operation}]:`, error);
  throw new Error(error?.message || `Supabase operation failed: ${operation}`);
};

// 1. Fetch CMS Content
export const getCMSContent = async (): Promise<SchoolContent> => {
  if (!isSupabaseConfigured) {
    return defaultSchoolContent;
  }

  try {
    const { data, error } = await supabase!
      .from('cms_content')
      .select('data')
      .eq('id', 'content')
      .single();

    if (error) {
      if (error.code === 'PGRST116') { // Row doesn't exist yet
        // Seed with default content
        const { error: insertError } = await supabase!
          .from('cms_content')
          .insert({ id: 'content', data: defaultSchoolContent });
        
        if (insertError) console.error("Failed to seed default content:", insertError);
        return defaultSchoolContent;
      }
      throw error;
    }

    return { ...defaultSchoolContent, ...(data.data as any) };
  } catch (err) {
    console.error("Failed to fetch CMS content from Supabase:", err);
    return defaultSchoolContent;
  }
};

// 2. Save CMS Content
export const saveCMSContent = async (content: SchoolContent): Promise<void> => {
  if (!isSupabaseConfigured) {
    throw new Error('Database connection required to save content.');
  }

  try {
    const { error } = await supabase!
      .from('cms_content')
      .upsert({ id: 'content', data: content, updated_at: new Date().toISOString() });

    if (error) throw error;
  } catch (err) {
    handleSupabaseError(err, 'saveCMSContent');
  }
};

// 3. Visitor stats (total, today, thisMonth) - strictly synced with Supabase `stats` table
export interface VisitorStats {
  total: number;
  today: number;
  thisMonth: number;
}

const getPeriodKeys = () => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const now = new Date();
  const year = parts.find((p) => p.type === 'year')?.value || String(now.getFullYear());
  const month = parts.find((p) => p.type === 'month')?.value || String(now.getMonth() + 1).padStart(2, '0');
  const day = parts.find((p) => p.type === 'day')?.value || String(now.getDate()).padStart(2, '0');
  return {
    dayKey: `${year}-${month}-${day}`,
    monthKey: `${year}-${month}`,
  };
};

const getLocalVisitorStats = (): VisitorStats => {
  const { dayKey, monthKey } = getPeriodKeys();
  const totalRaw = localStorage.getItem('school_visitor_count');
  const parsedTotal = totalRaw ? parseInt(totalRaw, 10) : 0;
  const total = Number.isFinite(parsedTotal) && parsedTotal >= 0 ? parsedTotal : 0;

  const storedDayKey = localStorage.getItem('school_visitor_day_key');
  const dayRaw = localStorage.getItem('school_visitor_day_count');
  const parsedDay = storedDayKey === dayKey && dayRaw ? parseInt(dayRaw, 10) : 0;
  const today = Number.isFinite(parsedDay) && parsedDay >= 0 ? parsedDay : 0;

  const storedMonthKey = localStorage.getItem('school_visitor_month_key');
  const monthRaw = localStorage.getItem('school_visitor_month_count');
  const parsedMonth = storedMonthKey === monthKey && monthRaw ? parseInt(monthRaw, 10) : 0;
  const thisMonth = Number.isFinite(parsedMonth) && parsedMonth >= 0 ? parsedMonth : 0;

  return { total, today, thisMonth };
};

const saveLocalVisitorStats = (stats: VisitorStats) => {
  const { dayKey, monthKey } = getPeriodKeys();
  localStorage.setItem('school_visitor_count', stats.total.toString());
  localStorage.setItem('school_visitor_day_key', dayKey);
  localStorage.setItem('school_visitor_day_count', stats.today.toString());
  localStorage.setItem('school_visitor_month_key', monthKey);
  localStorage.setItem('school_visitor_month_count', stats.thisMonth.toString());
};

export const getVisitorStats = async (): Promise<VisitorStats> => {
  if (!isSupabaseConfigured) {
    return getLocalVisitorStats();
  }

  const { dayKey, monthKey } = getPeriodKeys();
  const dayId = `visitors_day_${dayKey}`;
  const monthId = `visitors_month_${monthKey}`;

  try {
    const { data, error } = await supabase!
      .from('stats')
      .select('id, count')
      .in('id', ['visitors', dayId, monthId]);

    if (error) throw error;

    const map = new Map<string, number>();
    (data || []).forEach((row: { id: string; count: number }) => {
      if (typeof row.count === 'number') {
        map.set(row.id, row.count);
      }
    });

    const stats: VisitorStats = {
      total: map.get('visitors') ?? 0,
      today: map.get(dayId) ?? 0,
      thisMonth: map.get(monthId) ?? 0,
    };

    saveLocalVisitorStats(stats);
    return stats;
  } catch (err) {
    console.warn("Visitor table check deferred, using local visitor counter fallback:", err);
    return getLocalVisitorStats();
  }
};

export const incrementVisitorStats = async (): Promise<VisitorStats> => {
  if (!isSupabaseConfigured) {
    const localStats = getLocalVisitorStats();
    const nextLocal: VisitorStats = {
      total: localStats.total + 1,
      today: localStats.today + 1,
      thisMonth: localStats.thisMonth + 1,
    };
    saveLocalVisitorStats(nextLocal);
    return nextLocal;
  }

  const { dayKey, monthKey } = getPeriodKeys();
  const dayId = `visitors_day_${dayKey}`;
  const monthId = `visitors_month_${monthKey}`;

  try {
    const current = await getVisitorStats();
    const updated: VisitorStats = {
      total: current.total + 1,
      today: current.today + 1,
      thisMonth: current.thisMonth + 1,
    };
    const nowIso = new Date().toISOString();

    const { error } = await supabase!
      .from('stats')
      .upsert([
        { id: 'visitors', count: updated.total, updated_at: nowIso },
        { id: dayId, count: updated.today, updated_at: nowIso },
        { id: monthId, count: updated.thisMonth, updated_at: nowIso },
      ]);

    if (error) throw error;
    saveLocalVisitorStats(updated);
    return updated;
  } catch (err) {
    console.warn("Failed to update visitor stats in database, updating locally:", err);
    const localStats = getLocalVisitorStats();
    const nextLocal: VisitorStats = {
      total: localStats.total + 1,
      today: localStats.today + 1,
      thisMonth: localStats.thisMonth + 1,
    };
    saveLocalVisitorStats(nextLocal);
    return nextLocal;
  }
};

let initialVisitIncrementPromise: Promise<VisitorStats> | null = null;

export const incrementVisitorStatsOnce = (): Promise<VisitorStats> => {
  if (!initialVisitIncrementPromise) {
    initialVisitIncrementPromise = incrementVisitorStats();
  }
  return initialVisitIncrementPromise;
};

export const getVisitorCount = async (): Promise<number> => {
  const stats = await getVisitorStats();
  return stats.total;
};

export const incrementVisitorCount = async (): Promise<number> => {
  const stats = await incrementVisitorStats();
  return stats.total;
};

// 4. PPDB Registrants (pendaftaran)
export const getRegistrants = async (): Promise<any[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const { data, error } = await supabase!
      .from('pendaftaran')
      .select('*')
      .order('createdAt', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Supabase getRegistrants failed:", err);
    return [];
  }
};

export const addRegistrant = async (registrant: any): Promise<any> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { data, error } = await supabase!
      .from('pendaftaran')
      .insert([registrant])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Supabase addRegistrant failed:", err);
    throw err;
  }
};

export const updateRegistrant = async (id: string, updateData: any): Promise<void> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { error } = await supabase!
      .from('pendaftaran')
      .update(updateData)
      .eq('id', id);

    if (error) throw error;
  } catch (err) {
    handleSupabaseError(err, 'updateRegistrant');
  }
};

export const deleteRegistrant = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { error } = await supabase!
      .from('pendaftaran')
      .delete()
      .eq('id', id);

    if (error) throw error;
  } catch (err) {
    handleSupabaseError(err, 'deleteRegistrant');
  }
};

// 5. Testimonials (suara_komunitas)
export const getTestimonials = async (): Promise<any[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const { data, error } = await supabase!
      .from('suara_komunitas')
      .select('*')
      .order('createdAt', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Supabase getTestimonials failed:", err);
    return [];
  }
};

export const addTestimonial = async (testimonial: any): Promise<any> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { data, error } = await supabase!
      .from('suara_komunitas')
      .insert([testimonial])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Supabase addTestimonial failed:", err);
    throw err;
  }
};

// 6. Agendas
export const getAgendas = async (): Promise<any[]> => {
  if (!isSupabaseConfigured) return [];

  try {
    const { data, error } = await supabase!
      .from('agenda')
      .select('*')
      .order('date', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (err) {
    console.error("Failed to fetch agendas:", err);
    return [];
  }
};

export const addAgenda = async (agenda: any): Promise<any> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { data, error } = await supabase!
      .from('agenda')
      .insert([agenda])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (err) {
    console.error("Supabase addAgenda failed:", err);
    throw err;
  }
};

export const deleteAgenda = async (id: string): Promise<void> => {
  if (!isSupabaseConfigured) throw new Error('Database connection required.');

  try {
    const { error } = await supabase!
      .from('agenda')
      .delete()
      .eq('id', id);

    if (error) throw error;
  } catch (err) {
    console.error("Supabase deleteAgenda failed:", err);
    throw err;
  }
};
