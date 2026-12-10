import { TypeHtml } from '../type-html.abstract';
import type { ITypeLabel, LabelProps } from './label.interface';

export abstract class TypeLabel<Props extends LabelProps = LabelProps> extends TypeHtml<Props> implements ITypeLabel {
  dom: HTMLLabelElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('label');
  }
}
