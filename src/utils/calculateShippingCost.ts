// Definimos los tipos para la entrada y la salida
type ProductInput = {
  quantity: number;
  weight: number;
  length: number;
  width: number;
  height: number;
};

type ProductDetail = ProductInput & {
  item_cost: number;
};

type ShippingCostResult = {
  total_cost: number;
  detail: ProductDetail[];
};

export const calculateShippingCost = (
  transport_type: string,
  products: ProductInput[]
): ShippingCostResult => {
  let baseRate = 0;

  switch (transport_type) {
    case 'air':
      baseRate = 10;
      break;
    case 'sea':
      baseRate = 5;
      break;
    case 'rail':
      baseRate = 7;
      break;
    case 'road':
      baseRate = 8;
      break;
  }

  const detail: ProductDetail[] = [];
  let total = 0;

  for (const item of products) {
    const volume = item.length * item.width * item.height;
    const weightFactor = item.weight * 0.5;
    const itemBaseCost = (volume * 0.01 + weightFactor) * item.quantity;
    const itemTotalCost = Math.round(itemBaseCost * baseRate * 100) / 100;

    detail.push({
      ...item,
      item_cost: itemTotalCost,
    });
    total += itemTotalCost;
  }

  return {
    total_cost: Math.round(total * 100) / 100,
    detail: detail,
  };
};