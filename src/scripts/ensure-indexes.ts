import { ensureIndexes } from "../lib/indexes";
import { getDb } from "../lib/mongodb";

async function main() {
  const db = await getDb();
  await ensureIndexes(db);
  console.log("MongoDB indexes are up to date.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => {
    setTimeout(() => process.exit(0), 100);
  });
