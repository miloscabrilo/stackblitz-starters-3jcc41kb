import {
  Component,
  computed,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';

@Component({
  selector: 'checkbox',
  templateUrl: './checkbox.html',
  styleUrl: './checkbox.scss',
  standalone: true,
})
export class Checkbox implements ControlValueAccessor {
  public color = input<string>('blue');
  public value = model<boolean>(false);
  public error = input<boolean>(false);
  public size = input<string>('l');
  public disabled = model<boolean>(false);

  private ngControl = inject(NgControl, { optional: true, self: true });

  constructor() {
    // Register this component as the value accessor for the form control
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }
  }

  private onChange: ((value: boolean) => void) | null = null;
  private onTouched: (() => void) | null = null;
  private touched = signal(false);

  public checkboxClasses = computed(() => {
    const classes: string[] = [this.color(), this.size()];

    const { errors, touched, dirty } = this.ngControl?.control ?? {};
    if ((errors && (touched || dirty)) || this.error()) {
      classes.push('error');
    }

    if (this.value()) {
      classes.push('checked');
    } else {
      classes.push('unchecked');
    }

    return classes.join(' ');
  });

  public writeValue(value: boolean): void {
    this.value.set(value);
  }

  public registerOnChange(fn: (value: boolean) => void): void {
    this.onChange = fn;
  }

  public registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  public setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  public toggle(): void {
    // Prevent action if disabled
    if (this.disabled()) {
      return;
    }

    // Update model signal
    this.value.update((value: boolean) => !value);

    // Notify form control of the change
    if (this.onChange) {
      this.onChange(this.value());
    }

    // Mark as touched
    if (!this.touched()) {
      this.touched.set(true);
      if (this.onTouched) {
        this.onTouched();
      }
    }
  }
}
