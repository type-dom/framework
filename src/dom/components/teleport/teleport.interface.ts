import type { ITypeFragment, FragmentProps } from '../../../core/abstracts/type-fragment/type-fragment.interface';
import type { MaybeRef } from '../../../reactivity';

export interface ITeleport extends ITypeFragment {
  className: 'Teleport';
}

export interface TeleportProps extends FragmentProps {
  // to?: MaybeRef<string | HTMLElement>;
  disabled?: MaybeRef<boolean | undefined>;
}
