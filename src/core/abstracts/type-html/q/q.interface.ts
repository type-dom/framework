import { type IntrinsicElementAttributes } from '../../../../dom/modules/attribute/attribute.interface';
import type { ITypeHtml, HtmlProps } from '../type-html.interface';

export interface ITypeQ extends ITypeHtml {
  props: QProps;
}

export interface QProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['q'];
}
