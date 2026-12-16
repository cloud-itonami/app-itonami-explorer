<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-explorer — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-explorer-v1`
- **Display Name**: Itonami Explorer Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiExplorerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiExplorerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DatomLog` (PK: `entityId`) — An imported append-only Datom log collection (one EDN transaction per line) stored locally in the explorer.
- `DatomTransaction` (PK: `entityId`) — A single transaction within a Datom log, identified by its content-addressed CID.
- `Datom` (PK: `entityId`) — A single EAVT fact (entity, attribute, value, transaction) within the Datom store.
- `ExplorerEntity` (PK: `entityId`) — An entity reconstructed from the Datom log, viewable in EAVT form.
- `ChainVerification` (PK: `entityId`) — Result of recomputing all CIDs in a Datom log and checking chain integrity.
- `AttributeQuery` (PK: `entityId`) — A saved attribute-based query against the Datom store, returning matching entities.
