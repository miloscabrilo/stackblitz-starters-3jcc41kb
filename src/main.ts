import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Checkbox } from './checkbox/checkbox';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './main.html',
  imports: [Checkbox, ReactiveFormsModule],
})
export class App {
  public value = false;
  public valueSignal = signal(false);
  public disabled = false;
  public disabledSignal = signal(false);

  public checkboxFormControl = new FormControl(false, [
    this.checkboxSelected('Error message', true),
  ]);

  public ifNotSelected(): boolean {
    return this.value === false;
  }

  public toggleValue(): void {
    this.value = !this.value;
  }

  public toggleSignal(): void {
    this.valueSignal.update((a) => !a);
  }

  private checkboxSelected(i18nKey: string, expectedValue = true): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (control.value === expectedValue) {
        return null;
      } else {
        return {
          checkboxError: {
            expectedValue,
            actualValue: control.value,
          },
          i18nKey,
        };
      }
    };
  }
}

bootstrapApplication(App);
