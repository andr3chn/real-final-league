import postgres from 'postgres';
let sql;
export function connect() {
  const url = process.env.POSTGRES_URL || process.env.DATABASE_URL || process.env.SUPABASE_DB_URL;
  if (!url) throw Object.assign(new Error('No database connected yet'), { setup: 'database' });
  sql ||= postgres(url.replace(/[?&]supa=[^&]*/, ''), { prepare: false, max: 3, max_pipeline: 1, query_timeout: 10, idle_timeout: 20, connect_timeout: 10, ssl: /localhost|127\.0\.0\.1/.test(url) ? false : 'require', onnotice() {} });
  const q = (text, params = []) => sql.unsafe(text, params);
  q.tx = fn => sql.begin(t => fn((text, params = []) => t.unsafe(text, params)));
  return q;
}
