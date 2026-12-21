import * as i0 from "@angular/core";
import { ControlValueAccessor } from "@angular/forms";
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';
export declare class Button {
  readonly variant: import("@angular/core").InputSignal<ButtonVariant>;
  readonly size: import("@angular/core").InputSignal<ButtonSize>;
  readonly type: import("@angular/core").InputSignal<"button" | "submit" | "reset">;
  readonly disabled: import("@angular/core").InputSignal<boolean>;
  readonly loading: import("@angular/core").InputSignal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<Button, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Button, "ui-button", never, {
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "loading": {
      "alias": "loading";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export type BadgeTone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
export declare class Badge {
  readonly tone: import("@angular/core").InputSignal<BadgeTone>;
  static ɵfac: i0.ɵɵFactoryDeclaration<Badge, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Badge, "ui-badge", never, {
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class Spinner {
  readonly label: import("@angular/core").InputSignal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<Spinner, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Spinner, "ui-spinner", never, {
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class Card {
  static ɵfac: i0.ɵɵFactoryDeclaration<Card, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Card, "ui-card", never, {}, {}, never, ["[ui-card-header]", "*", "[ui-card-footer]"], true, never>;
}
/**
 * Wraps a native input and implements ControlValueAccessor so it works as a drop-in
 * replacement for a plain <input> inside a reactive form - `formControlName="email"` just
 * works, the same as any built-in control.
 */
export declare class FormField implements ControlValueAccessor {
  readonly label: import("@angular/core").InputSignal<string>;
  readonly type: import("@angular/core").InputSignal<"number" | "text" | "email" | "password">;
  readonly placeholder: import("@angular/core").InputSignal<string>;
  readonly hint: import("@angular/core").InputSignal<string>;
  readonly errorMessage: import("@angular/core").InputSignal<string>;
  protected readonly fieldId: string;
  protected readonly value: import("@angular/core").WritableSignal<string>;
  protected readonly disabled: import("@angular/core").WritableSignal<boolean>;
  private onChange;
  private onTouched;
  writeValue(value: string): void;
  registerOnChange(fn: (value: string) => void): void;
  registerOnTouched(fn: () => void): void;
  setDisabledState(isDisabled: boolean): void;
  protected handleInput(event: Event): void;
  protected handleBlur(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<FormField, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FormField, "ui-form-field", never, {
    "label": {
      "alias": "label";
      "required": true;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "hint": {
      "alias": "hint";
      "required": false;
      "isSignal": true;
    };
    "errorMessage": {
      "alias": "errorMessage";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * A declarative modal: `[open]` controls visibility, `(closed)` fires when the user backs out
 * (Escape key or backdrop click). Focus is trapped inside while open (via CDK's a11y module)
 * so keyboard/screen-reader users can't tab out to the page behind it.
 */
export declare class Modal {
  readonly open: import("@angular/core").InputSignal<boolean>;
  readonly closed: import("@angular/core").OutputEmitterRef<void>;
  protected handleEscape(): void;
  protected handleBackdropClick(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<Modal, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Modal, "ui-modal", never, {
    "open": {
      "alias": "open";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closed": "closed";
  }, never, ["[ui-modal-title]", "*", "[ui-modal-actions]"], true, never>;
}
export interface TableColumn<T> {
  key: keyof T & string;
  header: string;
  sortable?: boolean;
  align?: 'left' | 'right' | 'center';
}
/**
 * A generic data table: pass in a column config and a row array, get sorting for free on
 * whichever columns you mark sortable. Works with any row shape - `TableColumn<T>` keeps the
 * column keys type-checked against whatever row type you give it.
 */
export declare class Table<T extends Record<string, unknown>> {
  readonly columns: import("@angular/core").InputSignal<TableColumn<T>[]>;
  readonly rows: import("@angular/core").InputSignal<T[]>;
  readonly caption: import("@angular/core").InputSignal<string>;
  protected readonly sortKey: import("@angular/core").WritableSignal<string | null>;
  protected readonly sortDirection: import("@angular/core").WritableSignal<"asc" | "desc">;
  protected readonly sortedRows: import("@angular/core").Signal<T[]>;
  protected toggleSort(column: TableColumn<T>): void;
  protected cellValue(row: T, column: TableColumn<T>): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<Table<any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<Table<any>, "ui-table", never, {
    "columns": {
      "alias": "columns";
      "required": true;
      "isSignal": true;
    };
    "rows": {
      "alias": "rows";
      "required": true;
      "isSignal": true;
    };
    "caption": {
      "alias": "caption";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}