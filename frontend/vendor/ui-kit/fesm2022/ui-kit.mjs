import * as i0 from "@angular/core";
import { Component, HostListener, computed, forwardRef, input, output, signal } from "@angular/core";
import { NG_VALUE_ACCESSOR } from "@angular/forms";
import * as i1 from "@angular/cdk/a11y";
import { A11yModule } from "@angular/cdk/a11y";
var Button = class Button {
	variant = input("primary", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
	size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
	type = input("button", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
	disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
	loading = input(false, ...ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Button,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: Button,
		isStandalone: true,
		selector: "ui-button",
		inputs: {
			variant: {
				classPropertyName: "variant",
				publicName: "variant",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			size: {
				classPropertyName: "size",
				publicName: "size",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			type: {
				classPropertyName: "type",
				publicName: "type",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			disabled: {
				classPropertyName: "disabled",
				publicName: "disabled",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			loading: {
				classPropertyName: "loading",
				publicName: "loading",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			}
		},
		ngImport: i0,
		template: "<button\n  class=\"ui-button\"\n  [class]=\"'ui-button--' + variant() + ' ui-button--' + size()\"\n  [type]=\"type()\"\n  [disabled]=\"disabled() || loading()\"\n  [attr.aria-busy]=\"loading() || null\"\n>\n  @if (loading()) {\n    <span class=\"ui-button__spinner\" aria-hidden=\"true\"></span>\n  }\n  <span class=\"ui-button__label\"><ng-content /></span>\n</button>\n",
		styles: [".ui-button{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;font-family:inherit;font-weight:600;border-radius:6px;border:1px solid transparent;cursor:pointer;transition:background-color .15s ease,opacity .15s ease}.ui-button:disabled{cursor:not-allowed;opacity:.6}.ui-button--sm{padding:.3rem .75rem;font-size:.8125rem}.ui-button--md{padding:.55rem 1.1rem;font-size:.9375rem}.ui-button--lg{padding:.75rem 1.5rem;font-size:1.0625rem}.ui-button--primary{background-color:var(--ui-color-primary, #2563eb);color:#fff}.ui-button--primary:not(:disabled):hover{background-color:var(--ui-color-primary-hover, #1d4ed8)}.ui-button--secondary{background-color:var(--ui-color-surface, #f1f5f9);color:var(--ui-color-text, #0f172a);border-color:var(--ui-color-border, #cbd5e1)}.ui-button--secondary:not(:disabled):hover{background-color:var(--ui-color-surface-hover, #e2e8f0)}.ui-button--danger{background-color:var(--ui-color-danger, #dc2626);color:#fff}.ui-button--danger:not(:disabled):hover{background-color:var(--ui-color-danger-hover, #b91c1c)}.ui-button--ghost{background-color:transparent;color:var(--ui-color-primary, #2563eb)}.ui-button--ghost:not(:disabled):hover{background-color:var(--ui-color-surface, #f1f5f9)}.ui-button__spinner{width:.9em;height:.9em;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:ui-button-spin .6s linear infinite}@keyframes ui-button-spin{to{transform:rotate(360deg)}}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Button,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-button",
			standalone: true,
			template: "<button\n  class=\"ui-button\"\n  [class]=\"'ui-button--' + variant() + ' ui-button--' + size()\"\n  [type]=\"type()\"\n  [disabled]=\"disabled() || loading()\"\n  [attr.aria-busy]=\"loading() || null\"\n>\n  @if (loading()) {\n    <span class=\"ui-button__spinner\" aria-hidden=\"true\"></span>\n  }\n  <span class=\"ui-button__label\"><ng-content /></span>\n</button>\n",
			styles: [".ui-button{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;font-family:inherit;font-weight:600;border-radius:6px;border:1px solid transparent;cursor:pointer;transition:background-color .15s ease,opacity .15s ease}.ui-button:disabled{cursor:not-allowed;opacity:.6}.ui-button--sm{padding:.3rem .75rem;font-size:.8125rem}.ui-button--md{padding:.55rem 1.1rem;font-size:.9375rem}.ui-button--lg{padding:.75rem 1.5rem;font-size:1.0625rem}.ui-button--primary{background-color:var(--ui-color-primary, #2563eb);color:#fff}.ui-button--primary:not(:disabled):hover{background-color:var(--ui-color-primary-hover, #1d4ed8)}.ui-button--secondary{background-color:var(--ui-color-surface, #f1f5f9);color:var(--ui-color-text, #0f172a);border-color:var(--ui-color-border, #cbd5e1)}.ui-button--secondary:not(:disabled):hover{background-color:var(--ui-color-surface-hover, #e2e8f0)}.ui-button--danger{background-color:var(--ui-color-danger, #dc2626);color:#fff}.ui-button--danger:not(:disabled):hover{background-color:var(--ui-color-danger-hover, #b91c1c)}.ui-button--ghost{background-color:transparent;color:var(--ui-color-primary, #2563eb)}.ui-button--ghost:not(:disabled):hover{background-color:var(--ui-color-surface, #f1f5f9)}.ui-button__spinner{width:.9em;height:.9em;border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:ui-button-spin .6s linear infinite}@keyframes ui-button-spin{to{transform:rotate(360deg)}}\n"]
		}]
	}],
	propDecorators: {
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		disabled: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		loading: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "loading",
				required: false
			}]
		}]
	}
});
var Badge = class Badge {
	tone = input("neutral", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Badge,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.1.0",
		version: "22.3.4",
		type: Badge,
		isStandalone: true,
		selector: "ui-badge",
		inputs: { tone: {
			classPropertyName: "tone",
			publicName: "tone",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		ngImport: i0,
		template: "<span class=\"ui-badge\" [class]=\"'ui-badge--' + tone()\">\n  <ng-content />\n</span>\n",
		styles: [".ui-badge{display:inline-flex;align-items:center;padding:.15rem .6rem;border-radius:999px;font-size:.75rem;font-weight:600;line-height:1.4}.ui-badge--neutral{background-color:#e2e8f0;color:#334155}.ui-badge--success{background-color:#dcfce7;color:#166534}.ui-badge--warning{background-color:#fef3c7;color:#92400e}.ui-badge--danger{background-color:#fee2e2;color:#991b1b}.ui-badge--info{background-color:#dbeafe;color:#1e40af}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Badge,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-badge",
			standalone: true,
			template: "<span class=\"ui-badge\" [class]=\"'ui-badge--' + tone()\">\n  <ng-content />\n</span>\n",
			styles: [".ui-badge{display:inline-flex;align-items:center;padding:.15rem .6rem;border-radius:999px;font-size:.75rem;font-weight:600;line-height:1.4}.ui-badge--neutral{background-color:#e2e8f0;color:#334155}.ui-badge--success{background-color:#dcfce7;color:#166534}.ui-badge--warning{background-color:#fef3c7;color:#92400e}.ui-badge--danger{background-color:#fee2e2;color:#991b1b}.ui-badge--info{background-color:#dbeafe;color:#1e40af}\n"]
		}]
	}],
	propDecorators: { tone: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "tone",
			required: false
		}]
	}] }
});
var Spinner = class Spinner {
	label = input("Loading", ...ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []);
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Spinner,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.1.0",
		version: "22.3.4",
		type: Spinner,
		isStandalone: true,
		selector: "ui-spinner",
		inputs: { label: {
			classPropertyName: "label",
			publicName: "label",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		ngImport: i0,
		template: "<div class=\"ui-spinner\" role=\"status\">\n  <span class=\"ui-spinner__circle\" aria-hidden=\"true\"></span>\n  <span class=\"ui-spinner__sr-only\">{{ label() }}</span>\n</div>\n",
		styles: [".ui-spinner{display:inline-flex}.ui-spinner__circle{width:1.5rem;height:1.5rem;border:3px solid var(--ui-color-border, #cbd5e1);border-top-color:var(--ui-color-primary, #2563eb);border-radius:50%;animation:ui-spinner-spin .7s linear infinite}.ui-spinner__sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}@keyframes ui-spinner-spin{to{transform:rotate(360deg)}}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Spinner,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-spinner",
			standalone: true,
			template: "<div class=\"ui-spinner\" role=\"status\">\n  <span class=\"ui-spinner__circle\" aria-hidden=\"true\"></span>\n  <span class=\"ui-spinner__sr-only\">{{ label() }}</span>\n</div>\n",
			styles: [".ui-spinner{display:inline-flex}.ui-spinner__circle{width:1.5rem;height:1.5rem;border:3px solid var(--ui-color-border, #cbd5e1);border-top-color:var(--ui-color-primary, #2563eb);border-radius:50%;animation:ui-spinner-spin .7s linear infinite}.ui-spinner__sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}@keyframes ui-spinner-spin{to{transform:rotate(360deg)}}\n"]
		}]
	}],
	propDecorators: { label: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "label",
			required: false
		}]
	}] }
});
var Card = class Card {
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Card,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "14.0.0",
		version: "22.3.4",
		type: Card,
		isStandalone: true,
		selector: "ui-card",
		ngImport: i0,
		template: "<div class=\"ui-card\">\n  <div class=\"ui-card__header\">\n    <ng-content select=\"[ui-card-header]\" />\n  </div>\n  <div class=\"ui-card__body\">\n    <ng-content />\n  </div>\n  <div class=\"ui-card__footer\">\n    <ng-content select=\"[ui-card-footer]\" />\n  </div>\n</div>\n",
		styles: [".ui-card{display:flex;flex-direction:column;background-color:var(--ui-color-surface, #ffffff);border:1px solid var(--ui-color-border, #e2e8f0);border-radius:10px;overflow:hidden}.ui-card__header:empty,.ui-card__footer:empty{display:none}.ui-card__header{padding:1rem 1.25rem;border-bottom:1px solid var(--ui-color-border, #e2e8f0);font-weight:600}.ui-card__body{padding:1.25rem;flex:1}.ui-card__footer{padding:.875rem 1.25rem;border-top:1px solid var(--ui-color-border, #e2e8f0);background-color:var(--ui-color-surface-muted, #f8fafc)}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Card,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-card",
			standalone: true,
			template: "<div class=\"ui-card\">\n  <div class=\"ui-card__header\">\n    <ng-content select=\"[ui-card-header]\" />\n  </div>\n  <div class=\"ui-card__body\">\n    <ng-content />\n  </div>\n  <div class=\"ui-card__footer\">\n    <ng-content select=\"[ui-card-footer]\" />\n  </div>\n</div>\n",
			styles: [".ui-card{display:flex;flex-direction:column;background-color:var(--ui-color-surface, #ffffff);border:1px solid var(--ui-color-border, #e2e8f0);border-radius:10px;overflow:hidden}.ui-card__header:empty,.ui-card__footer:empty{display:none}.ui-card__header{padding:1rem 1.25rem;border-bottom:1px solid var(--ui-color-border, #e2e8f0);font-weight:600}.ui-card__body{padding:1.25rem;flex:1}.ui-card__footer{padding:.875rem 1.25rem;border-top:1px solid var(--ui-color-border, #e2e8f0);background-color:var(--ui-color-surface-muted, #f8fafc)}\n"]
		}]
	}]
});
let nextId = 0;
var FormField = class FormField {
	label = input.required(...ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []);
	type = input("text", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
	placeholder = input("", ...ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []);
	hint = input("", ...ngDevMode ? [{ debugName: "hint" }] : /* istanbul ignore next */ []);
	errorMessage = input("", ...ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []);
	fieldId = `ui-form-field-${nextId++}`;
	value = signal("", ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
	disabled = signal(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
	onChange = () => {};
	onTouched = () => {};
	writeValue(value) {
		this.value.set(value ?? "");
	}
	registerOnChange(fn) {
		this.onChange = fn;
	}
	registerOnTouched(fn) {
		this.onTouched = fn;
	}
	setDisabledState(isDisabled) {
		this.disabled.set(isDisabled);
	}
	handleInput(event) {
		const newValue = event.target.value;
		this.value.set(newValue);
		this.onChange(newValue);
	}
	handleBlur() {
		this.onTouched();
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: FormField,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: FormField,
		isStandalone: true,
		selector: "ui-form-field",
		inputs: {
			label: {
				classPropertyName: "label",
				publicName: "label",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			},
			type: {
				classPropertyName: "type",
				publicName: "type",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			placeholder: {
				classPropertyName: "placeholder",
				publicName: "placeholder",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			hint: {
				classPropertyName: "hint",
				publicName: "hint",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			},
			errorMessage: {
				classPropertyName: "errorMessage",
				publicName: "errorMessage",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			}
		},
		providers: [{
			provide: NG_VALUE_ACCESSOR,
			useExisting: forwardRef(() => FormField),
			multi: true
		}],
		ngImport: i0,
		template: "<div class=\"ui-form-field\">\n  <label [for]=\"fieldId\" class=\"ui-form-field__label\">{{ label() }}</label>\n  <input\n    [id]=\"fieldId\"\n    class=\"ui-form-field__input\"\n    [class.ui-form-field__input--error]=\"errorMessage()\"\n    [type]=\"type()\"\n    [placeholder]=\"placeholder()\"\n    [value]=\"value()\"\n    [disabled]=\"disabled()\"\n    [attr.aria-describedby]=\"errorMessage() ? fieldId + '-error' : hint() ? fieldId + '-hint' : null\"\n    [attr.aria-invalid]=\"errorMessage() ? true : null\"\n    (input)=\"handleInput($event)\"\n    (blur)=\"handleBlur()\"\n  />\n  @if (errorMessage()) {\n    <p [id]=\"fieldId + '-error'\" class=\"ui-form-field__error\" role=\"alert\">{{ errorMessage() }}</p>\n  } @else if (hint()) {\n    <p [id]=\"fieldId + '-hint'\" class=\"ui-form-field__hint\">{{ hint() }}</p>\n  }\n</div>\n",
		styles: [".ui-form-field{display:flex;flex-direction:column;gap:.35rem}.ui-form-field__label{font-size:.875rem;font-weight:600;color:var(--ui-color-text, #0f172a)}.ui-form-field__input{padding:.55rem .75rem;border:1px solid var(--ui-color-border, #cbd5e1);border-radius:6px;font-size:.9375rem;font-family:inherit}.ui-form-field__input:focus-visible{outline:2px solid var(--ui-color-primary, #2563eb);outline-offset:1px}.ui-form-field__input:disabled{background-color:var(--ui-color-surface-muted, #f1f5f9);cursor:not-allowed}.ui-form-field__input--error{border-color:var(--ui-color-danger, #dc2626)}.ui-form-field__hint{margin:0;font-size:.8125rem;color:var(--ui-color-text-muted, #64748b)}.ui-form-field__error{margin:0;font-size:.8125rem;color:var(--ui-color-danger, #dc2626)}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: FormField,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-form-field",
			standalone: true,
			providers: [{
				provide: NG_VALUE_ACCESSOR,
				useExisting: forwardRef(() => FormField),
				multi: true
			}],
			template: "<div class=\"ui-form-field\">\n  <label [for]=\"fieldId\" class=\"ui-form-field__label\">{{ label() }}</label>\n  <input\n    [id]=\"fieldId\"\n    class=\"ui-form-field__input\"\n    [class.ui-form-field__input--error]=\"errorMessage()\"\n    [type]=\"type()\"\n    [placeholder]=\"placeholder()\"\n    [value]=\"value()\"\n    [disabled]=\"disabled()\"\n    [attr.aria-describedby]=\"errorMessage() ? fieldId + '-error' : hint() ? fieldId + '-hint' : null\"\n    [attr.aria-invalid]=\"errorMessage() ? true : null\"\n    (input)=\"handleInput($event)\"\n    (blur)=\"handleBlur()\"\n  />\n  @if (errorMessage()) {\n    <p [id]=\"fieldId + '-error'\" class=\"ui-form-field__error\" role=\"alert\">{{ errorMessage() }}</p>\n  } @else if (hint()) {\n    <p [id]=\"fieldId + '-hint'\" class=\"ui-form-field__hint\">{{ hint() }}</p>\n  }\n</div>\n",
			styles: [".ui-form-field{display:flex;flex-direction:column;gap:.35rem}.ui-form-field__label{font-size:.875rem;font-weight:600;color:var(--ui-color-text, #0f172a)}.ui-form-field__input{padding:.55rem .75rem;border:1px solid var(--ui-color-border, #cbd5e1);border-radius:6px;font-size:.9375rem;font-family:inherit}.ui-form-field__input:focus-visible{outline:2px solid var(--ui-color-primary, #2563eb);outline-offset:1px}.ui-form-field__input:disabled{background-color:var(--ui-color-surface-muted, #f1f5f9);cursor:not-allowed}.ui-form-field__input--error{border-color:var(--ui-color-danger, #dc2626)}.ui-form-field__hint{margin:0;font-size:.8125rem;color:var(--ui-color-text-muted, #64748b)}.ui-form-field__error{margin:0;font-size:.8125rem;color:var(--ui-color-danger, #dc2626)}\n"]
		}]
	}],
	propDecorators: {
		label: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "label",
				required: true
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		placeholder: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "placeholder",
				required: false
			}]
		}],
		hint: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "hint",
				required: false
			}]
		}],
		errorMessage: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "errorMessage",
				required: false
			}]
		}]
	}
});
var Modal = class Modal {
	open = input(false, ...ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []);
	closed = output();
	handleEscape() {
		if (this.open()) this.closed.emit();
	}
	handleBackdropClick() {
		this.closed.emit();
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Modal,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: Modal,
		isStandalone: true,
		selector: "ui-modal",
		inputs: { open: {
			classPropertyName: "open",
			publicName: "open",
			isSignal: true,
			isRequired: false,
			transformFunction: null
		} },
		outputs: { closed: "closed" },
		host: { listeners: { "document:keydown.escape": "handleEscape()" } },
		ngImport: i0,
		template: "@if (open()) {\n  <div class=\"ui-modal__backdrop\" (click)=\"handleBackdropClick()\">\n    <div\n      class=\"ui-modal__panel\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      cdkTrapFocus\n      cdkTrapFocusAutoCapture\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"ui-modal__title\">\n        <ng-content select=\"[ui-modal-title]\" />\n      </div>\n      <div class=\"ui-modal__body\">\n        <ng-content />\n      </div>\n      <div class=\"ui-modal__actions\">\n        <ng-content select=\"[ui-modal-actions]\" />\n      </div>\n    </div>\n  </div>\n}\n",
		styles: [".ui-modal__backdrop{position:fixed;inset:0;background-color:#0f172a80;display:flex;align-items:center;justify-content:center;z-index:1000}.ui-modal__panel{background-color:var(--ui-color-surface, #ffffff);border-radius:10px;min-width:320px;max-width:min(90vw,480px);max-height:85vh;overflow-y:auto;padding:1.5rem;box-shadow:0 20px 40px #0f172a40}.ui-modal__title:empty,.ui-modal__actions:empty{display:none}.ui-modal__title{font-size:1.125rem;font-weight:700;margin-bottom:.75rem}.ui-modal__body{margin-bottom:1.25rem}.ui-modal__actions{display:flex;justify-content:flex-end;gap:.75rem}\n"],
		dependencies: [{
			kind: "ngmodule",
			type: A11yModule
		}, {
			kind: "directive",
			type: i1.CdkTrapFocus,
			selector: "[cdkTrapFocus]",
			inputs: ["cdkTrapFocus", "cdkTrapFocusAutoCapture"],
			exportAs: ["cdkTrapFocus"]
		}]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Modal,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-modal",
			standalone: true,
			imports: [A11yModule],
			template: "@if (open()) {\n  <div class=\"ui-modal__backdrop\" (click)=\"handleBackdropClick()\">\n    <div\n      class=\"ui-modal__panel\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      cdkTrapFocus\n      cdkTrapFocusAutoCapture\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"ui-modal__title\">\n        <ng-content select=\"[ui-modal-title]\" />\n      </div>\n      <div class=\"ui-modal__body\">\n        <ng-content />\n      </div>\n      <div class=\"ui-modal__actions\">\n        <ng-content select=\"[ui-modal-actions]\" />\n      </div>\n    </div>\n  </div>\n}\n",
			styles: [".ui-modal__backdrop{position:fixed;inset:0;background-color:#0f172a80;display:flex;align-items:center;justify-content:center;z-index:1000}.ui-modal__panel{background-color:var(--ui-color-surface, #ffffff);border-radius:10px;min-width:320px;max-width:min(90vw,480px);max-height:85vh;overflow-y:auto;padding:1.5rem;box-shadow:0 20px 40px #0f172a40}.ui-modal__title:empty,.ui-modal__actions:empty{display:none}.ui-modal__title{font-size:1.125rem;font-weight:700;margin-bottom:.75rem}.ui-modal__body{margin-bottom:1.25rem}.ui-modal__actions{display:flex;justify-content:flex-end;gap:.75rem}\n"]
		}]
	}],
	propDecorators: {
		open: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "open",
				required: false
			}]
		}],
		closed: [{
			type: i0.Output,
			args: ["closed"]
		}],
		handleEscape: [{
			type: HostListener,
			args: ["document:keydown.escape"]
		}]
	}
});
var Table = class Table {
	columns = input.required(...ngDevMode ? [{ debugName: "columns" }] : /* istanbul ignore next */ []);
	rows = input.required(...ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []);
	caption = input("", ...ngDevMode ? [{ debugName: "caption" }] : /* istanbul ignore next */ []);
	sortKey = signal(null, ...ngDevMode ? [{ debugName: "sortKey" }] : /* istanbul ignore next */ []);
	sortDirection = signal("asc", ...ngDevMode ? [{ debugName: "sortDirection" }] : /* istanbul ignore next */ []);
	sortedRows = computed(() => {
		const key = this.sortKey();
		if (!key) return this.rows();
		const direction = this.sortDirection();
		return [...this.rows()].sort((a, b) => {
			const aValue = a[key];
			const bValue = b[key];
			if (aValue === bValue) return 0;
			const comparison = aValue > bValue ? 1 : -1;
			return direction === "asc" ? comparison : -comparison;
		});
	}, ...ngDevMode ? [{ debugName: "sortedRows" }] : /* istanbul ignore next */ []);
	toggleSort(column) {
		if (!column.sortable) return;
		if (this.sortKey() === column.key) this.sortDirection.set(this.sortDirection() === "asc" ? "desc" : "asc");
		else {
			this.sortKey.set(column.key);
			this.sortDirection.set("asc");
		}
	}
	cellValue(row, column) {
		const value = row[column.key];
		return value == null ? "" : String(value);
	}
	static ɵfac = i0.ɵɵngDeclareFactory({
		minVersion: "12.0.0",
		version: "22.3.4",
		ngImport: i0,
		type: Table,
		deps: [],
		target: i0.ɵɵFactoryTarget.Component
	});
	static ɵcmp = i0.ɵɵngDeclareComponent({
		minVersion: "17.0.0",
		version: "22.3.4",
		type: Table,
		isStandalone: true,
		selector: "ui-table",
		inputs: {
			columns: {
				classPropertyName: "columns",
				publicName: "columns",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			},
			rows: {
				classPropertyName: "rows",
				publicName: "rows",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			},
			caption: {
				classPropertyName: "caption",
				publicName: "caption",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			}
		},
		ngImport: i0,
		template: "<table class=\"ui-table\">\n  @if (caption()) {\n    <caption>{{ caption() }}</caption>\n  }\n  <thead>\n    <tr>\n      @for (column of columns(); track column.key) {\n        <th\n          scope=\"col\"\n          [class.ui-table__sortable]=\"column.sortable\"\n          [style.text-align]=\"column.align ?? 'left'\"\n          [attr.aria-sort]=\"sortKey() === column.key ? (sortDirection() === 'asc' ? 'ascending' : 'descending') : null\"\n          (click)=\"toggleSort(column)\"\n        >\n          {{ column.header }}\n          @if (column.sortable && sortKey() === column.key) {\n            <span aria-hidden=\"true\">{{ sortDirection() === 'asc' ? '▲' : '▼' }}</span>\n          }\n        </th>\n      }\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of sortedRows(); track $index) {\n      <tr>\n        @for (column of columns(); track column.key) {\n          <td [style.text-align]=\"column.align ?? 'left'\">{{ cellValue(row, column) }}</td>\n        }\n      </tr>\n    } @empty {\n      <tr>\n        <td [attr.colspan]=\"columns().length\" class=\"ui-table__empty\">No data to show.</td>\n      </tr>\n    }\n  </tbody>\n</table>\n",
		styles: [".ui-table{width:100%;border-collapse:collapse;font-size:.9375rem}.ui-table caption{text-align:left;font-weight:600;margin-bottom:.5rem}.ui-table th,.ui-table td{padding:.6rem .9rem;border-bottom:1px solid var(--ui-color-border, #e2e8f0)}.ui-table th{font-weight:600;color:var(--ui-color-text-muted, #475569);-webkit-user-select:none;user-select:none}.ui-table__sortable{cursor:pointer}.ui-table__sortable:hover{color:var(--ui-color-text, #0f172a)}.ui-table__empty{text-align:center;color:var(--ui-color-text-muted, #64748b);padding:1.5rem}\n"]
	});
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.3.4",
	ngImport: i0,
	type: Table,
	decorators: [{
		type: Component,
		args: [{
			selector: "ui-table",
			standalone: true,
			template: "<table class=\"ui-table\">\n  @if (caption()) {\n    <caption>{{ caption() }}</caption>\n  }\n  <thead>\n    <tr>\n      @for (column of columns(); track column.key) {\n        <th\n          scope=\"col\"\n          [class.ui-table__sortable]=\"column.sortable\"\n          [style.text-align]=\"column.align ?? 'left'\"\n          [attr.aria-sort]=\"sortKey() === column.key ? (sortDirection() === 'asc' ? 'ascending' : 'descending') : null\"\n          (click)=\"toggleSort(column)\"\n        >\n          {{ column.header }}\n          @if (column.sortable && sortKey() === column.key) {\n            <span aria-hidden=\"true\">{{ sortDirection() === 'asc' ? '▲' : '▼' }}</span>\n          }\n        </th>\n      }\n    </tr>\n  </thead>\n  <tbody>\n    @for (row of sortedRows(); track $index) {\n      <tr>\n        @for (column of columns(); track column.key) {\n          <td [style.text-align]=\"column.align ?? 'left'\">{{ cellValue(row, column) }}</td>\n        }\n      </tr>\n    } @empty {\n      <tr>\n        <td [attr.colspan]=\"columns().length\" class=\"ui-table__empty\">No data to show.</td>\n      </tr>\n    }\n  </tbody>\n</table>\n",
			styles: [".ui-table{width:100%;border-collapse:collapse;font-size:.9375rem}.ui-table caption{text-align:left;font-weight:600;margin-bottom:.5rem}.ui-table th,.ui-table td{padding:.6rem .9rem;border-bottom:1px solid var(--ui-color-border, #e2e8f0)}.ui-table th{font-weight:600;color:var(--ui-color-text-muted, #475569);-webkit-user-select:none;user-select:none}.ui-table__sortable{cursor:pointer}.ui-table__sortable:hover{color:var(--ui-color-text, #0f172a)}.ui-table__empty{text-align:center;color:var(--ui-color-text-muted, #64748b);padding:1.5rem}\n"]
		}]
	}],
	propDecorators: {
		columns: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "columns",
				required: true
			}]
		}],
		rows: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "rows",
				required: true
			}]
		}],
		caption: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "caption",
				required: false
			}]
		}]
	}
});
export { Badge, Button, Card, FormField, Modal, Spinner, Table };

//# sourceMappingURL=ui-kit.mjs.map