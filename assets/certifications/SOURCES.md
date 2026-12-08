# Certification presentation assets — Phase 3C

Reviewed 24 November 2026. These are publisher-provided credential graphics used solely to identify qualifications already listed in the owner's CV data. The graphics are not evidence of an individual's award. Individual verification URLs were absent from the existing data; no public catalog page is presented as personal verification. No qualification, issuer, date, or study status has been changed.

| Local file | Existing qualification | Official source / match | Presentation |
| --- | --- | --- | --- |
| `comptia-security-plus.png` | CompTIA Security+ | Supplied local asset for VIS-021; no source URL or manifest bundled. | Supplied Security+ Certified Plus Series badge, used unchanged. No credential verification link added. |
| `microsoft-fundamentals.svg` | Microsoft SC-900: Security, Compliance, and Identity Fundamentals | [Microsoft Learn credential](https://learn.microsoft.com/en-us/credentials/certifications/security-compliance-and-identity-fundamentals/), [original SVG](https://learn.microsoft.com/en-us/media/learn/certification/badges/microsoft-certified-fundamentals-badge.svg) | Microsoft’s published Fundamentals badge, shown only for SC-900. Not used for the Microsoft course certificate. |
| `github-foundations.png` | GitHub Foundations | [GitHub-issued badge catalog](https://www.credly.com/org/github/badge/github-foundations), [original PNG](https://images.credly.com/images/024d0122-724d-4c5a-bd83-cfe3c4b7a073/image.png) | Exact named exam credential. |
| `google-cybersecurity.png` | Google Cybersecurity Professional Certificate | [Google Career Certificates badge catalog](https://www.credly.com/org/googlecareercertificates/badge/google-cybersecurity-certificate), [original PNG](https://images.credly.com/images/50cc91fd-d223-4ef0-a512-ab251ba7e812/image.png), [program](https://grow.google/certificates/cybersecurity/) | Learning/course-completion badge. Does not claim Security+ or a Google vendor examination. |
| `microsoft-cybersecurity.png` | Microsoft Cybersecurity Analyst Professional Certificate | [Coursera-issued Microsoft program badge](https://www.credly.com/org/coursera/badge/microsoft-cybersecurity-analyst-professional-certif), [original PNG](https://images.credly.com/images/5fe51375-a8b4-4f7e-91e3-f80452a1383d/blob) | Course certificate; original Coursera branding retained. Does not claim Microsoft Certified exam status. |

The four previously sourced assets and the newly supplied CompTIA asset are used unchanged. Runtime uses local paths, `object-fit: contain`, with no filters, recolouring, stretching, or synthetic logos. Publisher ownership and applicable earned-credential display terms remain in force; these assets are not offered as a reusable licensed brand pack. Public catalog matching validates the graphic's identity, not the owner's private certification record.

## Additional owner-supplied graphics — VIS-021

The owner explicitly approved using the pictures placed in this folder when the referenced `manifest.json` was found to be absent. Mappings follow the qualification names printed in the supplied pictures. These are recorded as owner-supplied graphics; no independent official provenance is asserted.

| Local file | Existing qualification | Presentation |
| --- | --- | --- |
| `Oracle .png` | Oracle Cloud Infrastructure Foundations Associate | Owner-supplied graphic, unchanged. |
| `FNB.png` | FNB App Academy — Full Stack Development | Owner-supplied graphic, unchanged. |
| `ALX.png` | ALX Software Engineering — Back-End Specialization | Owner-supplied graphic, unchanged. |
| `Rita africa .png` | Python Developer Certificate — RITA Africa | Owner-supplied graphic, unchanged. |

These four images replace only the corresponding issuer-text fallbacks. The five existing working badge assets remain unchanged. All nine use the existing 112 × 96 CSS-pixel image area with `object-fit: contain`, without filters, recolouring or stretching. Qualifications, issuers, dates and study statuses remain unchanged; no verification URLs are added.

The four current-focus items remain separately listed as in progress; no badges are assigned to them.

## Fonts

IBM Plex Sans Regular and SemiBold and IBM Plex Mono Regular are hosted locally under `assets/fonts/`, downloaded from the [IBM Plex repository](https://github.com/IBM/plex). `assets/fonts/OFL.txt` preserves the SIL Open Font License. Plex Sans is used for UI; Plex Mono is limited to code/preformatted technical content.

The local `Inter-Variable.ttf` and `Inter-OFL.txt` come from [Google Fonts' Inter distribution](https://github.com/google/fonts/tree/main/ofl/inter). Inter is retained specifically for the approved dynamic object labels, whose typography is outside this refinement. No external font requests remain.
