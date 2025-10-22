import { Router } from 'express';
import { body } from 'express-validator'; // Importamos 'body'
import { ShippingController } from '../controllers/shippingController';
import { handleInputErrors } from '../middlewares/validator'; // Importamos el manejador

const router = Router();

// 1. Cotizar envío (sin crearlo)
router.post(
  '/cost',
  // Validamos la entrada
  body('transport_type')
    .notEmpty()
    .withMessage('El tipo de transporte es obligatorio')
    .isIn(['air', 'sea', 'rail', 'road'])
    .withMessage('Tipo de transporte inválido (solo air, sea, rail, road)'),
  body('products')
    .isArray({ min: 1 })
    .withMessage('Debe incluir al menos un producto'),
  body('products.*.quantity')
    .isInt({ gt: 0 })
    .withMessage('La cantidad (quantity) debe ser un número entero positivo'),
  body('products.*.weight')
    .isFloat({ gt: 0 })
    .withMessage('El peso (weight) debe ser un número positivo'),
  body('products.*.length')
    .isFloat({ gt: 0 })
    .withMessage('La longitud (length) debe ser un número positivo'),
  body('products.*.width')
    .isFloat({ gt: 0 })
    .withMessage('El ancho (width) debe ser un número positivo'),
  body('products.*.height')
    .isFloat({ gt: 0 })
    .withMessage('La altura (height) debe ser un número positivo'),
  // Middleware que maneja los errores
  handleInputErrors,
  ShippingController.calculateShippingCost
);

// 2. Listar métodos de transporte
router.get('/transport-methods', ShippingController.listTransportMethods);

// 3. Crear envío
router.post('/', ShippingController.createShipping);

// 4. Listar envíos con filtros
router.get('/', ShippingController.listShippings);

// 5. Ver detalles de un envío
router.get('/:shipping_id', ShippingController.getShippingById);

// 6. Cancelar envío
router.post('/:shipping_id/cancel', ShippingController.cancelShipping);

export default router;