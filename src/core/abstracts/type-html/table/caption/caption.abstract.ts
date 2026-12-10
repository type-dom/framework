import { TypeHtml } from '../../type-html.abstract';
import type { ITypeTableCaption, TableCaptionProps } from './caption.interface';

export abstract class TypeTableCaption<Props extends TableCaptionProps = TableCaptionProps> extends TypeHtml<Props> implements ITypeTableCaption {
  dom: HTMLTableCaptionElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('caption');
  }
}
