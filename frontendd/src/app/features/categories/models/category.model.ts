export interface Category {
  id: number;
  categoryName: string;
  imageUrl?: string;
  imagePublicId?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
  removedAt?: Date | string | null;
  product?: any[];
  productCount?: number;
}

export interface CreateCategoryFormValue {
  id?: number;
  categoryName: string;
  file?: File | null;
}

export type CategoryStatusFilter = 'all' | 'active' | 'archived';
export type CategorySortOption =
  | 'updated-newest'
  | 'created-newest'
  | 'name-asc'
  | 'name-desc'
  | 'products-most'
  | 'products-least';
export type CategoryViewMode = 'table' | 'grid';
