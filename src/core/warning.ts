// import type { VNode } from './vnode'
import { type AnyFn, isFunction, isString } from '@type-dom/utils';
import {
  // type ComponentInternalInstance,
  // type ConcreteComponent,
  type Data,
  formatComponentName,
} from './component'
// import { isFunction, isString } from '@vue/shared'
// import { isRef, pauseTracking, resetTracking, toRaw } from '@vue/reactivity'
import { ErrorCodes, callWithErrorHandling } from './errorHandling'
// Direct imports (not the reactivity barrel) to avoid triggering
// reactivity/index -> watch -> vnode -> app -> type-fragment -> type-element
// -> TextNode -> TypeNode (TDZ) cycle.
import { isRef } from '../reactivity/ref';
import { toRaw } from '../reactivity/reactive';
import type { TypeNode } from './abstracts/type-node/type-node.abstract';

// type ComponentVNode = TypeNode & {
//   type: TypeNode // ConcreteComponent
// }

const stack: TypeNode[] = []

type TraceEntry = {
  vnode: TypeNode,
  recurseCount: number
}

type ComponentTraceStack = TraceEntry[]

export function pushWarningContext(vnode: TypeNode): void {
  stack.push(vnode)
}

export function popWarningContext(): void {
  stack.pop()
}

let isWarning = false

export function warn(msg: string, ...args: any[]): void {
  if (isWarning) return
  isWarning = true

  // avoid props formatting or warn handler tracking deps that might be mutated
  // during patch, leading to infinite recursion.
  // pauseTracking()

  const instance = stack.length ? stack[stack.length - 1] : null
  const appWarnHandler = instance && instance.config?.warnHandler as AnyFn;
  const trace = getComponentTrace()

  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      ErrorCodes.APP_WARN_HANDLER,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map(a => a.toString?.() ?? JSON.stringify(a)).join(''),
        instance, // && instance.proxy,
        trace
          .map(
            () => `at <${instance.className}>`,
          )
          .join('\n'),
        trace,
      ],
    )
  } else {
    const warnArgs = [`[TD warn]: ${msg}`, ...args]
    if (
      trace.length // &&
      // avoid spamming console during tests
      // !__TEST__
    ) {
      /* v8 ignore next 2 */
      warnArgs.push(`\n`, ...formatTrace(trace))
    }
    console.warn(...warnArgs)
  }

  // resetTracking()
  // resumeTracking();
  isWarning = false
}

export function getComponentTrace(): ComponentTraceStack {
  let currentVNode: TypeNode | undefined = stack[stack.length - 1]
  if (!currentVNode) {
    return []
  }

  // we can't just use the stack because it will be incomplete during updates
  // that did not start from the root. Re-construct the parent chain using
  // instance parent pointers.
  const normalizedStack: ComponentTraceStack = []

  while (currentVNode) {
    const last = normalizedStack[0]
    if (last && last.vnode === currentVNode) {
      last.recurseCount++
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0,
      })
    }
    const parentInstance: TypeNode | undefined = currentVNode.parent
      // currentVNode.component && currentVNode.component.parent
    currentVNode = parentInstance // && parentInstance.vnode
  }

  return normalizedStack
}

/* v8 ignore start */
function formatTrace(trace: ComponentTraceStack): any[] {
  const logs: any[] = []
  trace.forEach((entry, i) => {
    logs.push(...(i === 0 ? [] : [`\n`]), ...formatTraceEntry(entry))
  })
  return logs
}

function formatTraceEntry({ vnode, recurseCount }: TraceEntry): any[] {
  const postfix =
    recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``
  const isRoot = vnode ? vnode.parent == null : false
  const open = ` at <${formatComponentName(
    vnode,
    vnode,
    isRoot,
  )}`
  const close = `>` + postfix
  return vnode.props
    ? [open, ...formatProps(vnode.props as Data), close]
    : [open + close]
}

function formatProps(props: Data): any[] {
  const res: any[] = []
  const keys = Object.keys(props)
  keys.slice(0, 3).forEach(key => {
    res.push(...formatProp(key, props[key]))
  })
  if (keys.length > 3) {
    res.push(` ...`)
  }
  return res
}

function formatProp(key: string, value: unknown): any[]
function formatProp(key: string, value: unknown, raw: true): any
function formatProp(key: string, value: unknown, raw?: boolean): any {
  if (isString(value)) {
    value = JSON.stringify(value)
    return raw ? value : [`${key}=${value}`]
  } else if (
    typeof value === 'number' ||
    typeof value === 'boolean' ||
    value == null
  ) {
    return raw ? value : [`${key}=${value}`]
  } else if (isRef(value)) {
    value = formatProp(key, toRaw(value), true)
    return raw ? value : [`${key}=Ref<`, value, `>`]
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`]
  } else {
    value = toRaw(value)
    return raw ? value : [`${key}=`, value]
  }
}

/**
 * @internal
 */
export function assertNumber(val: unknown, type: string): void {
  // if (!__DEV__) return
  if (val === undefined) {
    return
  } else if (typeof val !== 'number') {
    warn(`${type} is not a valid number - ` + `got ${JSON.stringify(val)}.`)
  } else if (isNaN(val)) {
    warn(`${type} is NaN - ` + 'the duration expression might be incorrect.')
  }
}
/* v8 ignore stop */
