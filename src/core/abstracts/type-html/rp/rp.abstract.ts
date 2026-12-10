import { TypeHtml } from '../type-html.abstract';
import type { ITypeRp, RpProps } from './rp.interface';

export abstract class TypeRp<Props extends RpProps = RpProps> extends TypeHtml<Props> implements ITypeRp {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('rp');
  }
}
