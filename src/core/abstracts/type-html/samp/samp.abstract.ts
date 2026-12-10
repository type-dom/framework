import { TypeHtml } from '../type-html.abstract';
import type { ITypeSamp, SampProps } from './samp.interface';

export abstract class TypeSamp<Props extends SampProps = SampProps> extends TypeHtml<Props> implements ITypeSamp {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('samp');
  }
}
