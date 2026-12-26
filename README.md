# From Catalog to Compass — Product Portfolio Operating System

Interview prototype for **Product Port Lead – Deputy Department Manager, OnDemand**.

## Portfolio OS V4

The Portfolio OS now starts from the **actual public catalog architecture**, then overlays learner need states.

Core logic:

1. Understand catalog structure
2. Overlay learner needs
3. Separate:
   - true product overlap
   - discovery / naming confusion
   - true portfolio gap
4. Route journeys through OnDemand or LEARN ecosystem capabilities
5. Convert evidence into a portfolio decision

The public catalog snapshot includes multiple layers visible on the OnDemand storefront:
- core packs
- topic modules
- school-specific packs
- TCAS packs
- +Upskill bundles
- standalone Upskill
- multi-subject / faculty bundles

Product names / SKU labels / public prices are mapped from current public storefront pages. The snapshot is broader than the previous prototype but is **not presented as a complete internal SKU master**.

## Data note

Learner, commercial, margin, retention and customer-comment counts are synthetic prototype data.

Synthetic score distributions are conceptually calibrated using public historical national education benchmarks such as O-NET / A-Level where applicable. They are not school-level performance claims.

Competitor and customer-perception views are hypothesis / research structures unless backed by reproducible public or internal evidence.

## Scope

The prototype treats OnDemand as the owned portfolio. Cross-BU brands appear only when a learner need triggers a potential collaboration path.

## Predictive Growth & Adaptive Learning extension

This is an incremental extension of the existing Portfolio Intelligence and learner demo. It uses no proprietary operational data or real learner identities.

- **Phase 1:** Cohorts, configurable closed funnel, and Schools share 2023–2026 seeded longitudinal data in `src/intelligence/customer.ts`. Academic year/DEK grade progression is derived rather than independently randomized. Unique learners, orders, allocated lines and enrollments are separate; graduate exits are distinct from eligible non-return. School denominators are fictional grade-specific estimates, unavailable where scope is incompatible. The original overview still uses the original snapshot: it is not reconciled to this new corpus.
- **Phase 2:** Upper-secondary goal → diagnostic → domain diagnosis → Bio Rx → progress → reassessment → fixed timed mock. 80 original Biology/Math questions, with disjoint baseline/reassessment/mock pools. Two-parameter logistic IRT, MAP under N(0,1), posterior information SE, coverage-first adaptive selection, three-item minimum per domain and explicit uncertainty. Parameters and benchmark are seeded, not calibrated; domain scores are separate unidimensional estimates, not MIRT. The original Primary and Lower Secondary paths remain available. Resources and prices are synthetic; a teacher can review and override within constraints. Browser-local progress is a demonstration, not a production LMS. Mock time persists until completion. Correct answers are not rendered before submission; a frontend-only bank is not secure for high-stakes exams.
- **Phase 3:** Logistic regressions actually train on synthetic longitudinal snapshots with regularization, train-only standardization, temporal validation threshold selection and held-out ROC/PR AUC, precision, recall, Brier and calibration. Churn target is eligible next-year non-return, not confirmed disengagement. Conversion is paid within 30 days after lead. Performance is not evidence of external validity. Intervention records and draft experiments are browser-local; no messages, payments or campaigns are sent. Mock ProductOS adapter shares typed product identifiers, checks availability and exports structured forecast JSON. Forecasts use damped YoY enrollment growth (illustrative only). No live integration.
- **Next:** Replace seeded data and items only using approved mappings and calibrated evidence, add authenticated server-side assessment and persistence, experimentally validate pedagogy and conversion, link scores if justified, and connect the actual ProductOS contract.

### Validation
Requires Node 22.18+ (native TypeScript stripping; deployment is Node 24).

```sh
npm ci
npm test
npm run typecheck
npm run build
```

Unit tests cover IRT, MAP, adaptive selection and domain evidence, cohort retention and graduate separation, allocated order lines and unique funnel stages, population denominator constraints, feature cutoffs, recommendation eligibility and actual model fitting. Original navigation and visual design are retained.
