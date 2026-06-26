let isSafariCache: boolean | undefined;

export function isSafari(): boolean {
  if (typeof isSafariCache !== 'undefined') {
    return isSafariCache;
  }

  // Source: https://github.com/goldfire/howler.js/blob/v2.2.4/src/howler.core.js#L270
  isSafariCache =
    navigator.userAgent.indexOf('Safari') !== -1 &&
    navigator.userAgent.indexOf('Chrome') === -1;

  return isSafariCache;
}
