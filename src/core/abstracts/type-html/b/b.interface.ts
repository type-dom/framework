import type { ITypeHtml, HtmlProps } from '../type-html.interface';
import type { IntrinsicElementAttributes } from '../../../../dom/modules/attribute';

export interface ITypeB extends ITypeHtml {
  props: BProps;
}

export interface BProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['b'];
}
