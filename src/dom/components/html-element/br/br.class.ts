import { TypeBr } from '../../../../core/abstracts/type-html/br/br.abstract';
import type { BrProps } from '../../../../core/abstracts/type-html/br/br.interface';
import type { IBr } from './br.interface';

export class Br extends TypeBr implements IBr {
  className: 'Br';
  constructor(params: BrProps = {}) {
    super(params);
    this.className = 'Br';
  }
}
