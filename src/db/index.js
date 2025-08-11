import { Pool } from "pg";

const db = new Pool({
    connectionString: "postgres://postgres:53531@127.0.0.1/n23test",
});

db.on("error", (err) => {
    console.error("error on connecting to db", err.message);
    process.exit(1);
});

export default db;