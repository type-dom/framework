import { TypeHtml } from '../type-html.abstract';
import type { ITypeRt, RtProps } from './rt.interface';

export abstract class TypeRt<Props extends RtProps = RtProps> extends TypeHtml<Props> implements ITypeRt {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('rt');
  }
}
