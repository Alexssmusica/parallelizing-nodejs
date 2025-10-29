import { getPostgresConnection, Student } from './db.js'

const db = await getPostgresConnection();

process.on('message', (items: Student[]) => {
  for (const item of items) {
    db.students.insert(item)
      .then(() => {
        if (!process.send) return;
          process.send('item-done'); 
      })
      .catch((error) => {
        console.error(error);
      });
  }
});
