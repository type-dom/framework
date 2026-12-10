import type { SvgProps } from '../../../../core/abstracts/type-svg/type-svg.interface';
import { TypeSvg } from '../../../../core/abstracts/type-svg/type-svg.abstract';
import { addAttrObj, setAttrObj } from '../../../modules/attribute';
import { type ISvgLine } from './line.interface';

export class SvgLine extends TypeSvg implements ISvgLine {
  className: 'SvgLine';
  dom: SVGLineElement;
  override childNodes: [];
  x1 = 0;
  x2 = 0;
  y1 = 0;
  y2 = 0;

  constructor(params: SvgProps = {}) {
    super(params);
    this.className = 'SvgLine';
    this.dom = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'line'
    );
    this.childNodes = [];
    addAttrObj(this, {
      strokeWidth: 1,
      stroke: '#000',
      x1: this.x1,
      y1: this.y1,
      x2: this.x2,
      y2: this.y2,
    });
  }

  reset(x1: number, y1: number, x2: number, y2: number): SvgLine {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
    setAttrObj(this, {
      x1,
      y1,
      x2,
      y2,
    });
    return this;
  }
}
