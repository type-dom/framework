import type { MaybeRef } from '../../../reactivity';
import type { ITypeFragment, FragmentProps } from '../../../core/abstracts/type-fragment/type-fragment.interface';
import type { IChild } from '../../../core/abstracts/type-node/type-node.interface';

export interface IList extends ITypeFragment {
  className: 'List';
}

export interface ListProps extends FragmentProps {
  data?: MaybeRef<any[] | number | undefined>;
  getter?: (item: any, index?: number) => IChild;
}
