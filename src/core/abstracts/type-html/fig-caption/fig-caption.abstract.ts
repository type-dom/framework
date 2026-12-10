import { TypeHtml } from '../type-html.abstract';
import type { ITypeFigCaption, FigCaptionProps } from './fig-caption.interface';

export abstract class TypeFigCaption<Props extends FigCaptionProps = FigCaptionProps> extends TypeHtml<Props> implements ITypeFigCaption {
  dom: HTMLElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('figcaption');
  }
}
