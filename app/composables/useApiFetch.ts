import type { UseFetchOptions } from 'nuxt/app'

/**
 * Fetch data through Nuxt's useFetch and show a client error toast on failed responses.
 *
 * @param url Endpoint path or reactive getter.
 * @param options Standard useFetch options, plus `silent: true` to suppress the error toast.
 */
export function useApiFetch<T>(
  url: string | (() => string),
  options: UseFetchOptions<T> & { silent?: boolean } = {},
) {
  const { silent = false, onResponseError, ...fetchOptions } = options

  return useFetch(url, {
    ...fetchOptions,
    onResponseError(ctx) {
      if (!silent && import.meta.client) {
        const toast = useToast()
        const message = (ctx.response._data as { message?: string } | undefined)?.message
          || 'Could not reach the server. Try again in a moment.'
        toast.add({
          title: 'Request failed',
          description: message,
          color: 'error',
          icon: 'i-ci-circle-warning',
        })
      }

      if (typeof onResponseError === 'function') {
        return onResponseError(ctx)
      }
    },
  })
}
