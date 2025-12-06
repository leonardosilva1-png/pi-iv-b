import { Pool } from "pg";

const DB_URL = "postgresql://admin:asdmin@localhost:5432/gardenia";

const pool = new Pool({
  connectionString: DB_URL,
});

export default pool;
