import type { Request, Response } from 'express';
// Importamos la utilidad de cálculo
import { calculateShippingCost as calculateCostUtil } from '../utils/calculateShippingCost';

// Definimos el tipo esperado en el body
type ProductInput = {
  quantity: number;
  weight: number;
  length: number;
  width: number;
  height: number;
};

export class ShippingController {
  static calculateShippingCost = async (req: Request, res: Response) => {
    const {
      transport_type,
      products,
    }: {
      transport_type: string;
      products: ProductInput[];
    } = req.body;

    try {
      // Llamamos a la utilidad
      const result = calculateCostUtil(transport_type, products);
      // Devolvemos la respuesta
      res.json(result);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: 'Error al calcular el costo de envío' });
    }
  };

  static listTransportMethods = async (req: Request, res: Response) => {
    //logica
    const transportMethods = [
      { id: 'air', name: 'Aéreo' },
      { id: 'sea', name: 'Marítimo' },
      { id: 'rail', name: 'Ferroviario' },
      { id: 'road', name: 'Terrestre' },
    ];
    res.json(transportMethods);
  };

  static createShipping = async (req: Request, res: Response) => {
    //logica
  };

  static listShippings = async (req: Request, res: Response) => {
    //logica
  };

  static getShippingById = (req: Request, res: Response) => {
    //logica
  };

  static cancelShipping = async (req: Request, res: Response) => {
    //logica
  };
}