import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { CategoryForm } from '../../components/category-form/category-form';
import {
  Category,
  CategorySortOption,
  CategoryViewMode,
  CreateCategoryFormValue,
} from '../../models/category.model';

@Component({
  selector: 'app-category-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CategoryForm],
  templateUrl: './category.page.html',
  styleUrl: './category.page.css',
  host: {
    class: 'flex-1 flex flex-col min-h-0 min-w-0 w-full h-full overflow-hidden',
  },
})
export class CategoryPage {
  public categoryService = inject(CategoryService);

  // Filter & Search Signals
  public searchQuery = signal<string>('');
  public sortBy = signal<CategorySortOption>('updated-newest');
  public viewMode = signal<CategoryViewMode>('table');

  // Pagination Signals
  public currentPage = signal<number>(1);
  public pageSize = signal<number>(6);

  // Modal Signal
  public deleteConfirmCategory = signal<Category | null>(null);

  // Filtered & Sorted Categories
  public filteredCategories = computed(() => {
    let list = [...this.categoryService.categories()];
    const query = this.searchQuery().trim().toLowerCase();
    const sort = this.sortBy();

    // 1. Search Query
    if (query) {
      list = list.filter((c) => {
        const idStr = `#cat-${String(c.id).padStart(3, '0')}`.toLowerCase();
        const rawId = String(c.id);
        const name = (c.categoryName || '').toLowerCase();
        const pubId = (c.imagePublicId || '').toLowerCase();
        return (
          name.includes(query) ||
          idStr.includes(query) ||
          rawId.includes(query) ||
          pubId.includes(query)
        );
      });
    }

    // 2. Sorting
    list.sort((a, b) => {
      switch (sort) {
        case 'name-asc':
          return a.categoryName.localeCompare(b.categoryName);
        case 'name-desc':
          return b.categoryName.localeCompare(a.categoryName);
        case 'created-newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'products-most':
          return (b.productCount ?? 0) - (a.productCount ?? 0);
        case 'products-least':
          return (a.productCount ?? 0) - (b.productCount ?? 0);
        case 'updated-newest':
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    });

    return list;
  });

  public totalPages = computed(() =>
    Math.max(1, Math.ceil(this.filteredCategories().length / this.pageSize()))
  );

  public setSortBy(sort: CategorySortOption): void {
    this.sortBy.set(sort);
  }

  public setViewMode(mode: CategoryViewMode): void {
    this.viewMode.set(mode);
  }

  public setPage(page: number): void {
    if (page >= 1 && page <= this.totalPages()) {
      this.currentPage.set(page);
    }
  }

  public setPageSize(size: number): void {
    this.pageSize.set(size);
    this.currentPage.set(1);
  }

  public resetFilters(): void {
    this.searchQuery.set('');
    this.sortBy.set('updated-newest');
    this.currentPage.set(1);
  }

  // CRUD actions
  public openCreate(): void {
    this.categoryService.openCreateModal();
  }

  public openEdit(category: Category): void {
    this.categoryService.openEditModal(category);
  }

  public promptDelete(category: Category): void {
    this.deleteConfirmCategory.set(category);
  }

  public executeDelete(): void {
    const item = this.deleteConfirmCategory();
    if (item) {
      this.categoryService.deleteCategory(item.id);
      this.deleteConfirmCategory.set(null);
    }
  }

  public cancelDelete(): void {
    this.deleteConfirmCategory.set(null);
  }

  public handleFormSubmit(formValue: CreateCategoryFormValue): void {
    this.categoryService.saveCategory(formValue);
  }

  public closeModal(): void {
    this.categoryService.closeModal();
  }

  // Format Helpers
  public formatId(id: number): string {
    return `#CAT-${String(id).padStart(3, '0')}`;
  }

  public formatDate(dateStr: Date | string | undefined): string {
    if (!dateStr) return '—';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
      year: 'numeric',
    });
  }

  public formatTime(dateStr: Date | string | undefined): string {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
  }

  public getCategoryIcon(name: string): string {
    const lower = (name || '').toLowerCase();
    if (lower.includes('food')) return 'lunch_dining';
    if (lower.includes('bever') || lower.includes('coffee') || lower.includes('drink'))
      return 'local_cafe';
    if (lower.includes('dessert') || lower.includes('cake')) return 'cake';
    if (lower.includes('combo')) return 'fastfood';
    if (lower.includes('bakery') || lower.includes('pastry')) return 'bakery_dining';
    return 'category';
  }
}
