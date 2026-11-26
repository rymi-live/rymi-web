import { describe, expect, it } from 'vitest';
import { Rymi } from '../src/rymi';
import { isRymiSecretKey } from '../src/secretKey';

describe('isRymiSecretKey', () => {
    it('returns true for Rymi secret keys', () => {
        expect(isRymiSecretKey('rymi_abc')).toBe(true);
        expect(isRymiSecretKey('rymi_imp_x')).toBe(true);
    });

    it('returns false for publishable keys and non-secret values', () => {
        expect(isRymiSecretKey('rymi_pk_abc')).toBe(false);
        expect(isRymiSecretKey('sb_publishable_abc')).toBe(false);
        expect(isRymiSecretKey('')).toBe(false);
        expect(isRymiSecretKey(undefined)).toBe(false);
    });
});

describe('Rymi.createCall secret key guard', () => {
    it('throws when publishableKey is a secret key', () => {
        expect(() => Rymi.createCall({ publishableKey: 'rymi_secret123' })).toThrow(/secret key/);
    });

    it('throws when token is a secret key', () => {
        expect(() => Rymi.createCall({ url: 'wss://x', token: 'rymi_secret123' } as any)).toThrow(/secret key/);
    });

    it('does not throw for a publishable key', () => {
        expect(() => Rymi.createCall({ publishableKey: 'rymi_pk_ok' })).not.toThrow();
    });
});
