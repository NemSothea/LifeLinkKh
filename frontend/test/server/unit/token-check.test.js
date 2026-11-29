import { describe, expect, test } from 'vitest';
import { checksRevocation } from '../../../src/server/token-check.js';

describe('checksRevocation — when a token is also checked for revocation', () => {
    const FS = '127.0.0.1:8081';
    const AUTH = '127.0.0.1:9099';

    test('production always checks, even with emulator variables set', () => {
        expect(checksRevocation({ NODE_ENV: 'production' })).toBe(true);
        expect(checksRevocation({ NODE_ENV: 'production', FIRESTORE_EMULATOR_HOST: FS })).toBe(true);
    });

    test('a developer machine against the real project checks', () => {
        expect(checksRevocation({ NODE_ENV: 'development' })).toBe(true);
    });

    test('the full emulator stack (Auth emulator too) checks', () => {
        expect(
            checksRevocation({ NODE_ENV: 'development', FIRESTORE_EMULATOR_HOST: FS, FIREBASE_AUTH_EMULATOR_HOST: AUTH }),
        ).toBe(true);
    });

    test('only the demo setup — Firestore emulator, real Auth, not production — skips it', () => {
        expect(checksRevocation({ NODE_ENV: 'development', FIRESTORE_EMULATOR_HOST: FS })).toBe(false);
        expect(checksRevocation({ FIRESTORE_EMULATOR_HOST: FS })).toBe(false);
    });
});
