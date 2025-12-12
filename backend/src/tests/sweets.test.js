const request = require('supertest');
const app = require('../app');
const User = require('../models/User');
const Sweet = require('../models/Sweet');
const jwt = require('jsonwebtoken');

let adminToken;
let userToken;

describe('Sweets API Tests', () => {
  beforeAll(async () => {
    // Create admin user
    const adminUser = await User.create({
      username: 'adminuser',
      email: 'admin@example.com',
      password: 'password123',
      role: 'admin'
    });

    // Create regular user
    const regularUser = await User.create({
      username: 'regularuser',
      email: 'user@example.com',
      password: 'password123',
      role: 'user'
    });

    // Generate tokens
    adminToken = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET);
    userToken = jwt.sign({ id: regularUser._id }, process.env.JWT_SECRET);
  });

  test('GET /api/sweets - should get all sweets', async () => {
    // Create some test sweets
    await Sweet.create([
      {
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 2.99,
        quantity: 50
      },
      {
        name: 'Gummy Bears',
        category: 'Candy',
        price: 1.99,
        quantity: 100
      }
    ]);

    const response = await request(app)
      .get('/api/sweets')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);

    expect(response.body).toBeInstanceOf(Array);
    expect(response.body.length).toBe(2);
  });

  test('GET /api/sweets/search - should search sweets by name', async () => {
    await Sweet.create({
      name: 'Special Chocolate',
      category: 'Chocolate',
      price: 3.99,
      quantity: 25
    });

    const response = await request(app)
      .get('/api/sweets/search?name=chocolate')
      .set('Authorization', `Bearer ${userToken}`)
      .expect(200);

    expect(response.body.length).toBeGreaterThan(0);
    expect(response.body[0].name.toLowerCase()).toContain('chocolate');
  });

  test('POST /api/sweets - should create sweet (admin only)', async () => {
    const newSweet = {
      name: 'New Candy',
      category: 'Candy',
      price: 1.49,
      quantity: 200,
      description: 'A delicious new candy'
    };

    const response = await request(app)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${adminToken}`)
      .send(newSweet)
      .expect(201);

    expect(response.body).toHaveProperty('_id');
    expect(response.body).toHaveProperty('name', 'New Candy');
    expect(response.body).toHaveProperty('category', 'Candy');
  });

  test('POST /api/sweets - should fail for non-admin', async () => {
    const response = await request(app)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'Test Candy',
        category: 'Candy',
        price: 1.99,
        quantity: 50
      })
      .expect(403);

    expect(response.body).toHaveProperty('message', 'Not authorized as admin');
  });

  test('PUT /api/sweets/:id - should update sweet (admin only)', async () => {
    const sweet = await Sweet.create({
      name: 'Old Candy',
      category: 'Candy',
      price: 1.99,
      quantity: 50
    });

    const response = await request(app)
      .put(`/api/sweets/${sweet._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Updated Candy',
        price: 2.49
      })
      .expect(200);

    expect(response.body).toHaveProperty('name', 'Updated Candy');
    expect(response.body).toHaveProperty('price', 2.49);
  });

  test('DELETE /api/sweets/:id - should delete sweet (admin only)', async () => {
    const sweet = await Sweet.create({
      name: 'To Delete',
      category: 'Candy',
      price: 1.99,
      quantity: 50
    });

    await request(app)
      .delete(`/api/sweets/${sweet._id}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .expect(200);

    // Verify sweet is deleted
    const deletedSweet = await Sweet.findById(sweet._id);
    expect(deletedSweet).toBeNull();
  });
});