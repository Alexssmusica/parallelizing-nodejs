import { MongoClient, Collection } from 'mongodb';
import pg from 'pg';
import { variable } from './util/EnvUtil.js';
const { Client } = pg;

// Define types for MongoDB connection
interface MongoConnection {
  students: Collection<Student>;
  client: MongoClient;
}

// Define types for student data
interface Student {
  name: string;
  email: string;
  age: number;
  registeredAt: Date;
}

// Define types for PostgreSQL connection
interface PostgresConnection {
  client: pg.Client;
  students: {
    insert(person: Student): Promise<void>;
    list(limit?: number): Promise<any[]>;
    count(): Promise<number>;
    deleteAll(): Promise<void>;
    createTable(): Promise<void>;
  };
}

async function getMongoConnection(): Promise<MongoConnection> {
  const mongoUrl = `mongodb://${variable.MONGO_USER}:${variable.MONGO_PASSWORD}@${variable.MONGO_HOST}:${variable.MONGO_PORT}/?authSource=admin`;
  const client = new MongoClient(mongoUrl);

  try {
    await client.connect();

    const dbName = 'school';
    const db = client.db(dbName);
    const students = db.collection<Student>('students');

    return {
      students,
      client,
    };
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
}

async function getPostgresConnection(): Promise<PostgresConnection> {
  const client = new Client({
    user: variable.POSTGRES_USER,
    host: variable.POSTGRES_HOST,
    database: variable.POSTGRES_DB,
    password: variable.POSTGRES_PASSWORD,
    port: variable.POSTGRES_PORT,
  });

  await client.connect();
  return {
    client,
    students: {
      async insert(person: Student): Promise<void> {
        const { name, email, age, registeredAt } = person;
        const query = 'INSERT INTO students (name, email, age, registered_at) VALUES ($1, $2, $3, $4)';
        const values = [name, email, age, registeredAt];

        await client.query(query, values);
      },
      async list(limit = 100): Promise<any[]> {
        const query = 'SELECT * FROM students LIMIT $1';
        const values = [limit];

        const result = await client.query(query, values);
        return result.rows;
      },
      async count(): Promise<number> {
        const query = 'SELECT COUNT(*) as total FROM students';

        const result = await client.query(query);
        return Number(result.rows[0].total);
      },
      async deleteAll(): Promise<void> {
        const query = 'DELETE FROM students';

        await client.query(query);
      },
      async createTable(): Promise<void> {
        const createStudentsTableQuery = `
                CREATE TABLE IF NOT EXISTS students (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL,
                    age INT NOT NULL,
                    registered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )`;
        await client.query(createStudentsTableQuery);
      }
    }
  };
}

export { getMongoConnection, getPostgresConnection, Student, MongoConnection, PostgresConnection };
