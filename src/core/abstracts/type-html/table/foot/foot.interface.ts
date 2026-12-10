import type { IntrinsicElementAttributes } from '../../../../../dom/modules/attribute/attribute.interface';
import type { ITypeHtml, HtmlProps } from '../../type-html.interface';

export interface ITypeTableFoot extends ITypeHtml {
  props: TableFootProps;
}

export interface TableFootProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['tfoot'];
}
