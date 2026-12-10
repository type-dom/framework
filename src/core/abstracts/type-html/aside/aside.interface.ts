import type { ITypeHtml, HtmlProps } from '../type-html.interface';
import type { IntrinsicElementAttributes } from '../../../../dom/modules/attribute';

export interface ITypeAside extends ITypeHtml {
  props: AsideProps;
}

export interface AsideProps extends HtmlProps {
  attrObj?: IntrinsicElementAttributes['aside'];
}
