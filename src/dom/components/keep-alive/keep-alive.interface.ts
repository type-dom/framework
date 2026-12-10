import type { ITypeFragment, FragmentProps } from '../../../core/abstracts/type-fragment/type-fragment.interface';
import { TypeNode } from '../../../core/abstracts/type-node/type-node.abstract';

export interface IKeepAlive extends ITypeFragment {
  className: 'KeepAlive';
}


type MatchPattern = string | RegExp | (string | RegExp)[]

export interface KeepAliveProps extends FragmentProps {
  include?: MatchPattern
  exclude?: MatchPattern
  max?: number | string
}

export type CacheKey = PropertyKey | TypeNode; // | ConcreteComponent;


export type Cache = Map<CacheKey, TypeNode>
export type Keys = Set<CacheKey>
