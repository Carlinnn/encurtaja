import postgres from 'postgres';

const globalForPostgres = global;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not defined');
}

export const sql = globalForPostgres.sql || postgres(connectionString, {
  ssl: 'require',
  idle_timeout: 20,
  max_lifetime: 60 * 30,
});

if (process.env.NODE_ENV !== 'production') {
  globalForPostgres.sql = sql;
}

(async () => {
  try {
    await sql`SELECT 1`;
    console.log('✅ Banco de dados conectado com sucesso');
  } catch (err) {
    console.error('❌ Erro de conexão com o banco de dados:', err.message);
  }
})();
