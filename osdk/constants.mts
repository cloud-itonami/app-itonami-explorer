export const REPO_FULL_NAME = "cloud-itonami/app-itonami-explorer" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-explorer-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiexplorer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiExplorer" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Explorer Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Itonami Explorer app: content-addressed Datom logs, chain verification, EAVT entity browsing, and attribute queries over locally-stored append-only commit chains." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "AttributeQuery": "entityId",
  "ChainVerification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "import-log": {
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
