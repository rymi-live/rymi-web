export const SECRET_KEY_IN_BROWSER_MESSAGE =
    'This is a Rymi secret key (rymi_...). Secret keys give full access to your account and must never be used in a browser. ' +
    'Create a publishable key (rymi_pk_...) in Studio and use that instead.';

/** True for a Rymi secret key: starts with `rymi_` but is not a publishable `rymi_pk_` key. */
export function isRymiSecretKey(value: unknown): boolean {
    return typeof value === 'string' && value.startsWith('rymi_') && !value.startsWith('rymi_pk_');
}
