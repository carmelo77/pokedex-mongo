import { Model } from 'mongoose';

/**
 * Obtiene los campos que pueden ser ordenados desde el schema de Mongoose
 * @param model - Modelo de Mongoose
 * @param excludeFields - Campos a excluir del ordenamiento
 * @returns Array de campos permitidos para ordenamiento
 */
export const getSortableFields = <T>(
  model: Model<T>,
  excludeFields: string[] = ['_id', '__v', 'createdAt', 'updatedAt']
): string[] => {
  const schemaFields = Object.keys(model.schema.paths);
  
  return schemaFields.filter(field => !excludeFields.includes(field));
};
