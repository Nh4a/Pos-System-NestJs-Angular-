import {
  Component,
  effect,
  inject,
  input,
  InputSignal,
  output,
  OutputEmitterRef,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  ProductForm as productForm,
  ProductFormValue,
} from '../../../../models/product/create-product-form';
import { noSpaceValidator } from '../../../../shared/validators/noSpace.validator';
import { Product } from '../../../../models/product/product';
import { CategoryService } from '../../../categories/services/category.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  private formBuilder = inject(FormBuilder);
  public categoryService = inject(CategoryService)
  protected imagePreview: string | null = null;
  protected selectedFile: File | null = null;
  public product: InputSignal<Product | null> = input<Product | null>(null);
  public onSubmit: OutputEmitterRef<ProductFormValue> = output<ProductFormValue>();
  public onReset: OutputEmitterRef<void> = output<void>();
  public onClose: OutputEmitterRef<void> = output<void>();

  protected productForm: FormGroup<productForm> = this.formBuilder.group<productForm>({
    productName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3), noSpaceValidator()],
    }),

    unitPrice: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01)],
    }),

    categoryId : new FormControl<number|null>(null),
    
    stockQty: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)],
    }),

    description: new FormControl<string | null>(null),
  });

  constructor() {
    effect(() => {
      const pro = this.product();
      if (pro) {
        this.productForm.patchValue(pro);
        if (pro.imageUrl) {
          this.imagePreview = pro.imageUrl;
        }
      } else {
        this.productForm.reset();
        this.imagePreview = null;
        this.selectedFile = null;
      }
    });
  }

  protected onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0] ?? null;

    if (!this.selectedFile) {
      return;
    }

    if (this.selectedFile.size > 1024 * 1024 * 5) {
      alert('file is too large (max 5MB).');
    }

    this.imagePreview = URL.createObjectURL(this.selectedFile);
  }

  public reSetClick() {
    this.imagePreview = null;
    this.selectedFile = null;
    this.onReset.emit();
  }

  public submitClick() {
    this.onSubmit.emit({
      id: this.product()?.id,
      ...this.productForm.value,
      file: this.selectedFile || null,
    });
  }

  public closeClick() {
    this.onClose.emit();
  }
}
