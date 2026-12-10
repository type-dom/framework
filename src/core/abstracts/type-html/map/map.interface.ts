import { type IntrinsicElementAttributes } from '../../../../dom/modules/attribute/attribute.interface';
import type { ITypeHtml, HtmlProps } from '../type-html.interface';

export interface ITypeMap extends ITypeHtml {
  props: MapProps;
}

export interface MapProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['map'];
}
