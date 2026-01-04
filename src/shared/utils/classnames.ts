/**
 * 合并 class 名称
 * @param classes class 名称数组
 * @returns 合并后的 class 字符串
 *
 * @example
 * ```ts
 * classNames('btn', 'btn-primary', disabled && 'btn-disabled')
 * // => 'btn btn-primary btn-disabled'
 * ```
 */
export function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}
