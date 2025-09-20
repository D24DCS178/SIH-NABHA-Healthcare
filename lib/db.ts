// Lightweight DB availability helpers

export function isDatabaseConfigured(): boolean {
  // Check for Supabase configuration
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isConfigured = Boolean(supabaseUrl && supabaseKey && supabaseUrl !== 'your_supabase_project_url');
  console.log('Database configured:', isConfigured, 'URL:', supabaseUrl, 'Key exists:', !!supabaseKey);
  return isConfigured;
}

export async function isDatabaseReachable(timeoutMs: number = 2000): Promise<boolean> {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    if (!supabaseUrl || supabaseUrl === 'your_supabase_project_url') return false;
    
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/`, { 
      method: 'GET', 
      signal: controller.signal,
      headers: {
        'apikey': process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
      }
    });
    clearTimeout(timer);
    return res.ok;
  } catch {
    return false;
  }
}

export async function decideStorageMode(): Promise<'database' | 'local'> {
  const configured = isDatabaseConfigured();
  const reachable = configured ? await isDatabaseReachable().catch(() => false) : false;
  const mode: 'database' | 'local' = configured && reachable ? 'database' : 'local';
  if (typeof window !== 'undefined') {
    localStorage.setItem('storageMode', mode);
  }
  return mode;
}

export function getStorageMode(): 'database' | 'local' {
  if (typeof window === 'undefined') return 'local';
  return (localStorage.getItem('storageMode') as 'database' | 'local') || 'local';
}



