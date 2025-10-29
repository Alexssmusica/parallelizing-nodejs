import { initialize } from "./cluster.js";
import { getMongoConnection, getPostgresConnection, Student } from './db.js';
import cliProgress from 'cli-progress';
import { setTimeout } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import os from 'node:os';

const availableCPUs = os.cpus().length;
const CLUSTER_SIZE = availableCPUs - 1;
const mongoDB = await getMongoConnection();
const postgresDB = await getPostgresConnection();
const ITEMS_PER_PAGE = 4000;
const TASK_FILE = fileURLToPath(new URL('./background-task.js', import.meta.url));

await postgresDB.students.deleteAll();

async function* getAllPagedData(itemsPerPage: number, page = 0): AsyncGenerator<Student[], void, unknown> {
  const data = mongoDB.students.find().skip(page).limit(itemsPerPage);
  const items = await data.toArray();
  if (!items.length) return;

  const studentItems = items.map(item => ({
    name: item.name as string,
    email: item.email as string,
    age: item.age as number,
    registeredAt: item.registeredAt as Date
  }));

  yield studentItems;

  yield* getAllPagedData(itemsPerPage, page += itemsPerPage);
}

const total = await mongoDB.students.countDocuments();

const progress = new cliProgress.SingleBar({
  format: 'progress [{bar}] {percentage}% | {value}/{total} | {duration}s',
  clearOnComplete: false,
}, cliProgress.Presets.shades_classic);

progress.start(total, 0);
let totalProcessed = 0;
const cp = initialize(
  {
    backgroundTaskFile: TASK_FILE,
    clusterSize: CLUSTER_SIZE,
    amountToBeProcessed: total,
    async onMessage(_message) {
      progress.increment();

      if (++totalProcessed !== total) return;
      progress.stop();
      cp.killAll();

      const insertedOnSQLite = await postgresDB.students.count();
      console.log(`total on MongoDB ${total} and total on PostGres ${insertedOnSQLite}`);
      console.log(`are the same? ${total === insertedOnSQLite ? 'yes' : 'no'}`);
      process.exit();
    }
  }
);
await setTimeout(1000);

for await (const data of getAllPagedData(ITEMS_PER_PAGE)) {
  cp.sendToChild(data);
}
