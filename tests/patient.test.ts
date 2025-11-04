import request from 'supertest';
import app from '../src/app'; // Adjust the path if necessary
import { createPatient } from '../src/controllers/patientController';

describe('Patient API', () => {
  it('should create a new patient', async () => {
    const newPatient = {
      name: 'John Doe',
      email: 'john.doe@example.com',
      age: 30,
    };

    const response = await request(app)
      .post('/patients')
      .send(newPatient)
      .expect('Content-Type', /json/)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.name).toBe(newPatient.name);
    expect(response.body.email).toBe(newPatient.email);
  });

  it('should get a patient by ID', async () => {
    const patientId = 1; // Adjust based on your test data

    const response = await request(app)
      .get(`/patients/${patientId}`)
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toHaveProperty('id', patientId);
  });

  it('should update a patient', async () => {
    const patientId = 1; // Adjust based on your test data
    const updatedData = {
      name: 'Jane Doe',
    };

    const response = await request(app)
      .put(`/patients/${patientId}`)
      .send(updatedData)
      .expect('Content-Type', /json/)
      .expect(200);

    expect(response.body).toHaveProperty('name', updatedData.name);
  });

  it('should delete a patient', async () => {
    const patientId = 1; // Adjust based on your test data

    await request(app)
      .delete(`/patients/${patientId}`)
      .expect(204);
  });
});