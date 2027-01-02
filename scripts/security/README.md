# node-forge security regression suite

The Firefox development runner uses `web-ext -> @devicefarmer/adbkit -> node-forge`. Its RSA verifier is reachable when authenticating ADB keys. Keep this functionality available.

The project previously carried `patches/node-forge@1.4.0.patch`, a local backport of `lib/rsa.js` from [upstream contributor PR 1160](https://github.com/digitalbazaar/forge/pull/1160) (head `9842c3d3cf6f560270b4f42ab3c0c28c68e6f78e`). The upstream npm release 1.4.4 now ships equivalent hardening: before accepting an RSA PKCS#1 v1.5 signature, `lib/rsa.js` re-encodes the expected DigestInfo as canonical DER (with and without NULL parameters) and requires a byte match. The local patch has been removed and the lockfile resolves the unmodified upstream release. The reviewed version is now 1.7.0: its `lib/` matches the upstream `v1.7.0` tag, it has no dependencies or install scripts, and `lib/rsa.js` keeps the canonical DigestInfo check while adding limits on key sizes and exponents.

Verification intentionally rejects legacy BER/noncanonical DigestInfo encodings. Standard DER signatures with valid NULL or absent-NULL parameters, OpenSSL interoperability, RSA exponents 3 and 65537, SHA-1/256/384/512, PSS and NONE remain covered by regression tests.

Run `pnpm test:security`. Its 36 tests resolve the actual installed consumer, verify the installed version and `lib/rsa.js` hash recorded in `node-forge-security-provenance.json`, and exercise malformed OID/length/NULL/structure cases and real adbkit key parsing/authentication. The same malformed-encoding cases fail against the original 1.4.0 source. CI runs this command after frozen installation.

When node-forge changes version, review the upstream `lib/rsa.js` diff, rerun the suite with `FORGE_PATH=<unpacked package>` and update the version and hash in the provenance file.

`LICENSE.node-forge` preserves upstream licensing.
