import type { IntrinsicElementAttributes } from '../../../../dom/modules/attribute/attribute.interface';
import type { ITypeHtml, HtmlProps } from '../type-html.interface';

export interface ITypeLI extends ITypeHtml {
  props: LIProps
}

export interface LIProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['li'];
}
