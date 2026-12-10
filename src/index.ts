export type * from './interface';
// export * from './shared/cssVars'
export { toDisplayString } from './shared/toDisplayString';
// export * from './utils'; // vue3中没有这个
// core/index MUST be evaluated before reactivity/index, parser/index and dom/index:
// it defines TypeNode (via abstracts) before reactivity triggers watch -> vnode ->
// TypeNode, and before parser triggers TextNode -> type-element -> transformSlot ->
// CommentNode (extends TypeNode). Evaluating core first avoids TDZ errors.
export * from './core/index';
export * from './reactivity/index';
export * from './parser/index';
export { render } from './core/renderer/render';

export { createAnchor } from './core/renderer/anchor';
export { removeBetween } from './core/renderer/removeBetween';
export * from './dom/index';
export * from './test-utils';
export * from './util';

import '@type-dom/utils';
