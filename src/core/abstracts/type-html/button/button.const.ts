// todo 具体样式应该在自定义组件中设置，而不是在基类中设置。
import type { CSSProperties } from '../../../../dom/modules/style/style.interface';

export const buttonStyle: Partial<CSSProperties> = {
  // appearance: 'none',
  textAlign: 'center',
  boxSizing: 'border-box',
  outline: 'none',
  margin: '0',
  height: '32px',
  lineHeight: '1.5',
  transition: '0.1s'
};
