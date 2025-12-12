const request = require('supertest');
const app = require('../app');
const User = require('../models/User');

describe('Auth API Tests', () => {
  test('POST /api/auth/register - should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser',
        email: 'test@example.com',
        password: 'password123'
      })
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).toHaveProperty('_id');
    expect(response.body).toHaveProperty('username', 'testuser');
    expect(response.body).toHaveProperty('email', 'test@example.com');
    expect(response.body).toHaveProperty('role', 'user');
  });

  test('POST /api/auth/register - should fail with existing email', async () => {
    // Create user first
    await User.create({
      username: 'existinguser',
      email: 'existing@example.com',
      password: 'password123'
    });

    const response = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'testuser2',
        email: 'existing@example.com', // Same email
        password: 'password123'
      })
      .expect(400);

    expect(response.body).toHaveProperty('message', 'User already exists');
  });

  test('POST /api/auth/login - should login existing user', async () => {
    // First register a user
    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'loginuser',
        email: 'login@example.com',
        password: 'password123'
      });

    // Then login
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'login@example.com',
        password: 'password123'
      })
      .expect(200);

    expect(response.body).toHaveProperty('_id');
    expect(response.body).toHaveProperty('email', 'login@example.com');
  });

  test('POST /api/auth/login - should fail with wrong password', async () => {
    // First register a user
    await request(app)
      .post('/api/auth/register')
      .send({
        username: 'wrongpassuser',
        email: 'wrongpass@example.com',
        password: 'password123'
      });

    // Try login with wrong password
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'wrongpass@example.com',
        password: 'wrongpassword'
      })
      .expect(401);

    expect(response.body).toHaveProperty('message', 'Invalid credentials');
  });

  test('POST /api/auth/login - should fail with non-existent email', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'nonexistent@example.com',
        password: 'password123'
      })
      .expect(401);

    expect(response.body).toHaveProperty('message', 'Invalid credentials');
  });
});