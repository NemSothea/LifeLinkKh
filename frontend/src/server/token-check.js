/**
 * Whether `verifyIdToken` should also check revocation (SEC-REVIEW-003 F-05).
 *
 * Always yes, except in one local setup: the demo, where the app signs in with real Google
 * (Firebase Auth has no Google emulator for a phone) while the portal stores in the Firestore
 * emulator. There the portal runs WITHOUT `FIREBASE_AUTH_EMULATOR_HOST`, so the Admin SDK checks
 * the token's signature against Google's public keys as usual. Only the revocation lookup is
 * skipped: it is a `getUser` call against the real project, and a laptop on the emulator stack
 * holds no credential for that. (With `FIREBASE_AUTH_EMULATOR_HOST` set, firebase-admin accepts
 * nothing but the emulator's unsigned tokens, so every real token from the app was refused.)
 *
 * All three must hold to skip it: not a production build, the Firestore emulator in use, and
 * no Auth emulator. Vercel sets NODE_ENV=production and never sets the emulator variable, so
 * production always checks.
 *
 * @param {Record<string, string | undefined>} env
 * @returns {boolean}
 */
export function checksRevocation(env = process.env) {
    const localRealAuth =
        env.NODE_ENV !== 'production' &&
        Boolean(env.FIRESTORE_EMULATOR_HOST) &&
        !env.FIREBASE_AUTH_EMULATOR_HOST;
    return !localRealAuth;
}
