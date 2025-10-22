import request from 'supertest';
import server from '../server'; // Importamos tu app de express
import { db } from '../config/db'; // Importamos la db para cerrarla

describe('POST /shippings/cost', () => {
  test('debería devolver 200 y el costo calculado', async () => {
    const data = {
      transport_type: 'air',
      products: [
        { quantity: 1, weight: 10, length: 50, width: 50, height: 50 },
        { quantity: 2, weight: 2, length: 10, width: 10, height: 10 },
      ],
    };

    const res = await request(server).post('/shippings/cost').send(data);

    expect(res.status).toBe(200);
    expect(res.body.total_cost).toBe(12770);
  });

  test('debería devolver 400 si el transport_type es inválido', async () => {
    const data = {
      transport_type: 'bicicleta', // Inválido
      products: [
        { quantity: 1, weight: 10, length: 50, width: 50, height: 50 },
      ],
    };

    const res = await request(server).post('/shippings/cost').send(data);

    expect(res.status).toBe(400);
    expect(res.body.errors[0].msg).toContain('Tipo de transporte inválido');
  });

  test('debería devolver 400 si "quantity" es inválida', async () => {
    const data = {
      transport_type: 'road',
      products: [
        { quantity: -1, weight: 10, length: 50, width: 50, height: 50 },
      ],
    };

    const res = await request(server).post('/shippings/cost').send(data);

    expect(res.status).toBe(400);
    expect(res.body.errors[0].msg).toContain('cantidad (quantity) debe ser un número entero positivo');
  });
});

// Cerramos la conexión de la BD al final de las pruebas
afterAll(async () => {
  await db.close();
});