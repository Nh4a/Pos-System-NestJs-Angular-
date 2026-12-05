import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, CreateCategoryFormValue } from '../../models/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './category-form.html',
})
export class CategoryForm implements OnChanges {
  @Input() category: Category | null = null;
  @Input() isSubmitting: boolean = false;

  @Output() onSubmit = new EventEmitter<CreateCategoryFormValue>();
  @Output() onClose = new EventEmitter<void>();
  @Output() onReset = new EventEmitter<void>();

  public imagePreview: string | null = null;
  public selectedFile: File | null = null;

  public categoryForm = new FormGroup({
    categoryName: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
    ]),
    description: new FormControl(''),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['category']) {
      if (this.category) {
        this.categoryForm.patchValue({
          categoryName: this.category.categoryName,
          // description: this.category.description || '',
        });
        this.imagePreview = this.category.imageUrl || null;
        this.selectedFile = null;
      } else {
        this.resetFormState();
      }
    }
  }

  public onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFile = file;

      const reader = new FileReader();
      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };
      reader.readAsDataURL(file);
    }
  }

  public removeImage(): void {
    this.selectedFile = null;
    this.imagePreview = null;
  }

  public submitForm(): void {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched();
      return;
    }

    const payload: CreateCategoryFormValue = {
      id: this.category?.id,
      categoryName: this.categoryForm.value.categoryName!.trim(),
      // description: this.categoryForm.value.description?.trim() || undefined,
      file: this.selectedFile,
    };

    this.onSubmit.emit(payload);
  }

  public resetFormState(): void {
    this.categoryForm.reset();
    this.selectedFile = null;
    this.imagePreview = null;
    this.onReset.emit();
  }

  public close(): void {
    this.onClose.emit();
  }
}
