import { TypeHtml } from '../type-html.abstract';
import type { ITypeEm, EmProps } from './em.interface';

export abstract class TypeEm<Props extends EmProps = EmProps> extends TypeHtml<Props> implements ITypeEm {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('em');
  }
}
