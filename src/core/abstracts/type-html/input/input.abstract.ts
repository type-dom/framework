import { type InputHTMLAttributes } from '../../../../dom/modules/attribute';
import { type ToMaybeRefs } from '../../../../reactivity';
import { TypeHtml } from '../type-html.abstract';
import type { ITypeInput, InputProps } from './input.interface';

export abstract class TypeInput<Props extends InputProps = InputProps, A extends ToMaybeRefs<InputHTMLAttributes> = ToMaybeRefs<InputHTMLAttributes>>
  extends TypeHtml<Props, A, HTMLInputElement> implements ITypeInput {
  dom: HTMLInputElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('input');
  }
}
