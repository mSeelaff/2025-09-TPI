import { calculateShippingCost } from './calculateShippingCost';

describe('calculateShippingCost', () => {
  test('debería calcular el costo correctamente para "air"', () => {
    const products = [
      { quantity: 1, weight: 10, length: 50, width: 50, height: 50 }, // 12550
      { quantity: 2, weight: 2, length: 10, width: 10, height: 10 },  // 220
    ];
    const transport_type = 'air'; // Tasa: 10

    const result = calculateShippingCost(transport_type, products);

    expect(result.total_cost).toBe(12770);
    expect(result.detail.length).toBe(2);
    expect(result.detail[0].item_cost).toBe(12550);
  });
});