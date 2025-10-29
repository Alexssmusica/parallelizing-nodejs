import { getPostgresConnection, Student } from './db.js';

if (typeof process.send === 'undefined') {
  throw new Error('This script must be run as a child process');
}

const db = await getPostgresConnection();

process.on('message', (items: Student[]) => {
  for (const item of items) {
    db.students.insert(item)
      .then(() => {
        process.send!('item-done');
      })
      .catch((error) => {
        console.error(error);
      });
  }
});
