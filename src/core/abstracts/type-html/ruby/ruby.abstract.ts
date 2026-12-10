import { TypeHtml } from '../type-html.abstract';
import type { ITypeRuby, RubyProps } from './ruby.interface';

export abstract class TypeRuby<Props extends RubyProps = RubyProps> extends TypeHtml<Props> implements ITypeRuby {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('ruby');
  }
}
