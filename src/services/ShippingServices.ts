
import Shipping from '../models/shippings';       
import ShippingLog from '../models/ShippingLog';   
import ProductItem from '../models/ProductItem'; 

export const ShippingService = { 
    
    /**
     * Implementación del Apartado 5: Busca un envío por ID utilizando Sequelize.
     */
    async getShippingDetails(shippingId: number) { 
        
        try {
            // Usamos findByPk (Find by Primary Key) de Sequelize.
            const shippingData = await Shipping.findByPk(shippingId, {


                include: [
                    { model: ShippingLog, as: 'logs' }, 
                    { model: ProductItem, as: 'products' } 
                ]
            });

            // Sequelize devuelve null si no encuentra el registro (Manejo del 404)
            if (!shippingData) {
                return null; 
            }

            // Convertimos la instancia de Sequelize a un objeto JSON simple para la respuesta.
            return shippingData.toJSON();

        } catch (error: any) {
            // Capturamos cualquier error de la DB/Asociación para que el Controller lance 500.
            console.error('Error de Sequelize al buscar envío:', error.message);
            throw new Error(`Error en la capa de datos (Sequelize): ${error.message}`);
        }
    },
    
    // otros métodos
};