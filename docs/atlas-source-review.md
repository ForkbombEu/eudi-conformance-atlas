# Atlas source review

Review timestamp (UTC): 2026-12-03
Previous review: 2026-11-25 (overlapping lookback applied)

## Sources checked

- EUDI ARF releases (GitHub): latest release v3.0.0 (23 July 2026); no newer release seen.
- EUDI standards and technical specifications repository, issues sorted by update date (first page of 21 read).
- IETF Datatracker, draft-ietf-oauth-sd-jwt-vc.
- W3C Digital Credentials Working Draft (https://www.w3.org/TR/digital-credentials/).
- OpenID specification listing (https://openid.net/specs/), partially read (first 100,000 characters).
- Web search for new EUDI, ARF and ETSI publications (no December 2026 results).

## Confirmed findings

- SD-JWT VC: draft-ietf-oauth-sd-jwt-vc-28 is dated 2026-11-30. The Datatracker shows IESG state "RFC Ed Queue" (awaiting reference checker and formatting). It is not yet an RFC. The Atlas record previously cited draft 27 in IESG Evaluation.
- Commission interim erratum (issue 691, opened 2026-12-01) on ETSI TS 119 472-1 V1.2.1 clause 5.5. Interim reading: put the EAA subject public key in `cnf` as a `jwk`, consistent with HAIP 1.0, and do not use the certificate representations. Conformance testing applies this reading. It is not an ETSI correction and has no legal effect. The Commission plans to ask ETSI to remove the certificate representations in a future version.
- Open discrepancy (issue 692, opened 2026-12-02) on ETSI TS 119 472-1 V1.2.1 clause 5.2.1.2. It asks how `vct#integrity` and Type Metadata apply to a PID whose `vct` is the URN `urn:eudi:pid:1`. No Commission response was recorded at review time. It is a community report, not an adopted position.
- W3C Digital Credentials: a new Working Draft is dated 2026-12-03 (previously 2026-11-23). Still a Working Draft.
- Issue 679 (ETSI TS 119 475 errata) was updated on 2026-12-03. The change itself was not inspected.

## Not changed

- ETSI editions and assessment-version pins (FCAF draft pins draft-16; ARF and HAIP pins unchanged).
- No new documents were added.

## Inaccessible or incomplete references

- OpenID specification listing: output truncated, so OpenID4VC and HAIP entries were not checked.
- GitHub issue list: only page 1 of 21 read.
- EUR-Lex, ETSI, ENISA, CEN/CENELEC, ISO, EWC, WE BUILD, NIST NCCoE and IETF mailing lists were not directly checked in this run. Coverage is therefore partial.
- Issue 679 and the W3C draft's change log were not read in detail.
