export function debounce<CB extends (...args: unknown[]) => void>(
  callback: CB,
  delay: number
) {
  // ReturnType<typeof setTimeout>: serve tanto para o tipo do navegador
  // (number) quanto para o do Node (Timeout), que o TypeScript também enxerga
  let timer: ReturnType<typeof setTimeout> | undefined
  return function <T>(this: T, ...args: Parameters<typeof callback>) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      timer = undefined
      callback.apply(this, args)
    }, delay)
  }
}
