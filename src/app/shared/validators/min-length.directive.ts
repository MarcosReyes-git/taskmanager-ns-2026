
import { Directive, forwardRef, Input } from '@angular/core'
import {
  AbstractControl,
  NG_VALIDATORS,
  ValidationErrors,
  Validator,
} from '@angular/forms'

@Directive({
  standalone: false,
  selector: '[appMinLength]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MinLengthDirective),
      multi: true,
    },
  ],
})
export class MinLengthDirective implements Validator {
  @Input('appMinLength') minLength: string | number = 3

  validate(control: AbstractControl): ValidationErrors | null {
    const value = String(control.value ?? '').trim()

    // Permitir que el campo esté vacío
    if (value.length === 0) {
      return null
    }

    const requiredLength = Number(this.minLength)

    if (value.length < requiredLength) {
      return {
        appMinLength: {
          requiredLength,
          actualLength: value.length,
        },
      }
    }

    return null
  }
}
