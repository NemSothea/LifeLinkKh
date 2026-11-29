import { describe, expect, test } from 'vitest';
import { decodeCallableData } from '../../../src/server/callable-wire.js';

const INT64 = 'type.googleapis.com/google.protobuf.Int64Value';
const UINT64 = 'type.googleapis.com/google.protobuf.UInt64Value';

describe('decodeCallableData — the callable wire format, as onCall decoded it', () => {
    // What the Android app actually sends for createRequest: a Dart int is a Java Long.
    test('an Int64Value becomes a number', () => {
        const data = {
            hospitalId: 'h1',
            unitsNeeded: { '@type': INT64, value: '2' },
            urgency: 'CRITICAL',
        };
        expect(decodeCallableData(data)).toEqual({ hospitalId: 'h1', unitsNeeded: 2, urgency: 'CRITICAL' });
    });

    test('UInt64Value and negatives decode; nested objects and arrays are walked', () => {
        expect(decodeCallableData({ a: [{ b: { '@type': UINT64, value: '7' } }], c: { '@type': INT64, value: '-3' } }))
            .toEqual({ a: [{ b: 7 }], c: -3 });
    });

    test('plain JSON passes through unchanged', () => {
        const plain = { s: 'x', n: 1, f: 1.5, t: true, z: null, arr: [1, 'a'], o: { k: 'v' } };
        expect(decodeCallableData(plain)).toEqual(plain);
        expect(decodeCallableData(undefined)).toBeUndefined();
    });

    test('an unsafe or malformed long stays a wrapper, so the handler still refuses it', () => {
        const huge = { '@type': INT64, value: '9007199254740993' };
        const junk = { '@type': INT64, value: '1e3' };
        expect(decodeCallableData(huge)).toEqual(huge);
        expect(decodeCallableData(junk)).toEqual(junk);
    });

    test('other @type objects are not decoded', () => {
        const other = { '@type': 'type.googleapis.com/google.protobuf.StringValue', value: '5' };
        expect(decodeCallableData(other)).toEqual(other);
    });
});
