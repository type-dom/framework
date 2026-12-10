import type { HTMLAttributes } from '../../../../dom';
import type { ToMaybeRefs } from '../../../../reactivity';
import { TypeHtml } from '../type-html.abstract';
import type { ITypeButton, ButtonProps } from './button.interface';

// 所有继承的具体类，应该统一成一个封装的自定义Button组件。
export abstract class TypeButton<Props extends ButtonProps = ButtonProps, Attrs extends ToMaybeRefs<HTMLAttributes> = ToMaybeRefs<HTMLAttributes>>
  extends TypeHtml<Props, Attrs> implements ITypeButton {
  dom: HTMLButtonElement;

  constructor(params: Props = {} as Props)  {
    super(params);
    this.dom = document.createElement('button');

    // this.childNodes = [new TextNode('')]; // 默认值
  }

  setTitle(title: string): void {
    this.textNode?.setText(title);
  }
}
