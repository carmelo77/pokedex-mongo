/**
 * Construye un objeto de ordenamiento para MongoDB basado en los parámetros de sort
 * @param sort - Objeto con campos y direcciones de ordenamiento
 * @param allowedFields - Array de campos permitidos para ordenamiento
 * @param defaultSort - Objeto de ordenamiento por defecto
 * @returns Objeto de ordenamiento compatible con MongoDB
 */
export const buildSortObject = (
  sort?: Record<string, 'asc' | 'desc'>,
  allowedFields: string[] = [],
  defaultSort: Record<string, 1 | -1> = { _id: 1 }
): Record<string, 1 | -1> => {
  
  if (!sort || Object.keys(sort).length === 0) {
    return defaultSort;
  }

  const sortObject: Record<string, 1 | -1> = {};
  
  for (const [field, direction] of Object.entries(sort)) {
    if (allowedFields.includes(field)) {
      sortObject[field] = direction === 'desc' ? -1 : 1;
    }
  }
  
  // Si no hay campos válidos después del filtrado, usar default
  return Object.keys(sortObject).length === 0 ? defaultSort : sortObject;
};
