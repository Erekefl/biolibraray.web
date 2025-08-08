import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';

@Injectable({ providedIn: 'root' })
export class ValidationService {
  validateForm(form: FormGroup) {
    if (form.invalid) {
      this.markAllAsDirty(form);
      let fields = this.getInvalidFields(form);
      if (!fields.length)
        fields = [''];
      return fields;
    }
    return [];
  }

  private markAllAsDirty(form: FormGroup) {
    Object.values(form.controls).forEach(control => {
      if (control instanceof FormGroup) {
        this.markAllAsDirty(control);
      } else {
        control.markAsDirty();
      }
    });
  }

  private getInvalidFields(form: FormGroup): string[] {
    return Object.keys(form.controls).flatMap(key => {
      const control = form.get(key);

      if (control instanceof FormGroup) {
        return this.getInvalidFields(control);
      }

      return control?.invalid ? [this.getFieldLabel(key) || key] : [];
    });
  }


  private getFieldLabel(formControlName: string): string | null {
    const element = document.querySelector(
      `[formControlName="${formControlName}"]`
    );
    return element?.previousElementSibling?.textContent?.trim() || null;
  }
}
