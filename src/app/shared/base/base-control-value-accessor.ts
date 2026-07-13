import { Optional, Self } from "@angular/core";
import { ControlValueAccessor, NgControl } from "@angular/forms";

export abstract class BaseControlValueAccessor<T>
implements ControlValueAccessor {

    value!: T;

    disabled = false;

    constructor(
        @Optional()
        @Self()
        public ngControl: NgControl
    ) {
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
    }

    private onChange: (value:T)=>void = ()=>{};
    private onTouched: ()=>void = ()=>{};

    writeValue(value:T): void {
        this.value = value;
    }

    registerOnChange(fn:any): void {
        this.onChange = fn;
    }

    registerOnTouched(fn:any): void {
        this.onTouched = fn;
    }

    setDisabledState(isDisabled:boolean): void {
        this.disabled = isDisabled;
    }

    updateValue(value:T): void {
        this.value = value;
        this.onChange(value);
    }

    blur(): void {
        this.onTouched();
    }

    get showError(): boolean {
        return !!(
            this.ngControl?.invalid &&
            (this.ngControl.touched || this.ngControl.dirty)
        );
    }

    get errorMessage(): string {

        const errors = this.ngControl?.errors;

        if (!errors) return '';

        if (errors['required'])
            return 'This field is required';

        if (errors['maxlength'])
            return `Maximum ${errors['maxlength'].requiredLength} characters`;

        if (errors['minlength'])
            return `Minimum ${errors['minlength'].requiredLength} characters`;

        if (errors['email'])
            return 'Invalid email';

        if (errors['pattern'])
            return 'Invalid format';

        return 'Invalid value';
    }

}