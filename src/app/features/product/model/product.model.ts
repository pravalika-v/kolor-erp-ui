export interface Product {

  id?: number;

  name: string;

  sku: string;

  barcode?: string;

  description?: string;

  categoryId: number;

  categoryName?: string;

  unit: string;

  purchasePrice: number;

  sellingPrice: number;

  taxPercentage?: number;

  status?: string;

}