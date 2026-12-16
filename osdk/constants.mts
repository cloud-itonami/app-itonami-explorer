export const REPO_FULL_NAME = "cloud-itonami/app-itonami-explorer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-explorer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiexplorer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiExplorer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Explorer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Itonami Explorer app, modeling content-addressed Datom logs, chain verification, entity browsing, and attribute queries over a local append-only commit chain." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiExplorerToRepositoryAnchor",
    "fromObject": "DatomLog",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiExplorerToCanonicalParent",
    "fromObject": "DatomLog",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-explorer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DatomLog": "entityId",
  "DatomTransaction": "entityId",
  "Datom": "entityId",
  "ExplorerEntity": "entityId",
  "ChainVerification": "entityId",
  "AttributeQuery": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "import-datom-log": {
    "objectType": "DatomLog",
    "primaryKey": "entityId"
  },
  "verify-chain": {
    "objectType": "ChainVerification",
    "primaryKey": "entityId"
  },
  "browse-entity": {
    "objectType": "ExplorerEntity",
    "primaryKey": "entityId"
  },
  "query-by-attribute": {
    "objectType": "AttributeQuery",
    "primaryKey": "entityId"
  },
  "list-logs": {
    "objectType": "DatomLog",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
