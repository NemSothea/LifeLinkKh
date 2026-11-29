const LONG_TYPES = new Set([
    'type.googleapis.com/google.protobuf.Int64Value',
    'type.googleapis.com/google.protobuf.UInt64Value',
]);

/**
 * Decode the callable protocol's wire values into plain JSON, the way Cloud Functions' `onCall`
 * did before a handler ran (ADR 0010 moved the functions into this server, and the decoding was
 * left behind).
 *
 * The Firebase SDKs send a 64-bit integer — every Dart `int` from the Android app, which the
 * plugin hands over as a Java `Long` — not as a number but as
 * `{"@type": "type.googleapis.com/google.protobuf.Int64Value", "value": "1"}`. Undecoded, a
 * handler sees an object where it expects a number, and `createRequest` refused every request
 * from Android with "unitsNeeded is 1–20.".
 *
 * Only those two types are decoded; any other object, `@type` or not, is walked and kept as is.
 * A value that is not a safe integer stays the wrapper, so a handler's own check still refuses it.
 *
 * @param {unknown} value
 * @returns {unknown}
 */
export function decodeCallableData(value) {
    if (Array.isArray(value)) return value.map(decodeCallableData);
    if (value === null || typeof value !== 'object') return value;
    const record = /** @type {Record<string, unknown>} */ (value);
    if (typeof record['@type'] === 'string' && LONG_TYPES.has(record['@type'])) {
        const raw = record.value;
        const n = typeof raw === 'string' && /^-?\d+$/.test(raw) ? Number(raw) : NaN;
        return Number.isSafeInteger(n) ? n : value;
    }
    const out = /** @type {Record<string, unknown>} */ ({});
    for (const [k, v] of Object.entries(record)) out[k] = decodeCallableData(v);
    return out;
}
