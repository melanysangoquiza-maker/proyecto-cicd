const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;
let app;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  process.env.MONGODB_URI = mongoServer.getUri();
  await mongoose.connect(process.env.MONGODB_URI);
  app = require('../app');
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
  await mongoServer.stop();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

describe('API /api/entries', () => {
  test('GET /api/entries devuelve un arreglo vacío al inicio', async () => {
    const res = await request(app).get('/api/entries');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
  });

  test('POST /api/entries crea una nueva entrada con nombre y edad', async () => {
    const res = await request(app).post('/api/entries').send({ nombre: 'Cristian', edad: 25 });
    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe('Cristian');
    expect(res.body.edad).toBe(25);
  });

  test('POST /api/entries funciona sin edad (campo opcional)', async () => {
    const res = await request(app).post('/api/entries').send({ nombre: 'Melany' });
    expect(res.statusCode).toBe(201);
    expect(res.body.nombre).toBe('Melany');
  });

  test('POST /api/entries falla si no se envía nombre', async () => {
    const res = await request(app).post('/api/entries').send({});
    expect(res.statusCode).toBe(400);
  });

  test('GET /api/entries devuelve las entradas creadas', async () => {
    await request(app).post('/api/entries').send({ nombre: 'Ana', edad: 30 });
    const res = await request(app).get('/api/entries');
    expect(res.body.length).toBe(1);
    expect(res.body[0].nombre).toBe('Ana');
  });
});

describe('GET /health', () => {
  test('responde con status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});