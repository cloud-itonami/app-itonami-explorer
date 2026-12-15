import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-explorer under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatomLog = defineObject({
  apiName: "DatomLog",
  displayName: "Datom Log",
  pluralDisplayName: "Datom Logs",
  description: "A content-addressed append-only commit chain of Datom transactions imported from EDN lines into local storage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logLabel: str(),
    transactionCount: int(),
    rawSizeBytes: int(),
    importedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomTransaction = defineObject({
  apiName: "DatomTransaction",
  displayName: "Datom Transaction",
  pluralDisplayName: "Datom Transactions",
  description: "A single transaction within a Datom log, containing a set of Datoms and a content-addressed CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    previousCid: str(),
    datomCount: int(),
    sequenceIndex: int(),
    isTampered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatom = defineObject({
  apiName: "Datom",
  displayName: "Datom",
  pluralDisplayName: "Datoms",
  description: "An individual EAVT fact (Entity-Attribute-Value-Timestamp) within a transaction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    subjectEid: str(),
    attributeAid: str(),
    valueVid: str(),
    txIndex: int(),
    added: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExplorerEntity = defineObject({
  apiName: "ExplorerEntity",
  displayName: "Explorer Entity",
  pluralDisplayName: "Explorer Entitys",
  description: "An entity reconstructed from EAVT Datoms, browsable in the Explorer UI.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    attributeCount: int(),
    lastModifiedTx: int(),
    hasRetraction: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributeQuery = defineObject({
  apiName: "AttributeQuery",
  displayName: "Attribute Query",
  pluralDisplayName: "Attribute Querys",
  description: "A saved or ad-hoc query over Datoms filtered by attribute (and optionally value).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryLabel: str(),
    attributeFilter: str(),
    valueFilter: str(),
    resultCount: int(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainVerification = defineObject({
  apiName: "ChainVerification",
  displayName: "Chain Verification",
  pluralDisplayName: "Chain Verifications",
  description: "Result of a full CID recomputation pass over a Datom log to detect tampering.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logEntityId: str(),
    verifiedCount: int(),
    failedCount: int(),
    firstFailureIndex: int(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContainsTransaction = defineLink({
  apiName: "containsTransaction",
  one: {
    object: objDatomLog,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomTransaction,
    metadata: {
      apiName: "parentLog",
      displayName: "parentLog",
      pluralDisplayName: "parentLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHoldsDatom = defineLink({
  apiName: "holdsDatom",
  one: {
    object: objDatomTransaction,
    metadata: {
      apiName: "datoms",
      displayName: "datoms",
      pluralDisplayName: "datoms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatom,
    metadata: {
      apiName: "parentTransaction",
      displayName: "parentTransaction",
      pluralDisplayName: "parentTransaction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResolvesToEntity = defineLink({
  apiName: "resolvesToEntity",
  one: {
    object: objDatom,
    metadata: {
      apiName: "entities",
      displayName: "entities",
      pluralDisplayName: "entities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorerEntity,
    metadata: {
      apiName: "sourceDatom",
      displayName: "sourceDatom",
      pluralDisplayName: "sourceDatom",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQueriesLog = defineLink({
  apiName: "queriesLog",
  one: {
    object: objAttributeQuery,
    metadata: {
      apiName: "logs",
      displayName: "logs",
      pluralDisplayName: "logs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLog,
    metadata: {
      apiName: "queriedLog",
      displayName: "queriedLog",
      pluralDisplayName: "queriedLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiesLog = defineLink({
  apiName: "verifiesLog",
  one: {
    object: objChainVerification,
    metadata: {
      apiName: "logs",
      displayName: "logs",
      pluralDisplayName: "logs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLog,
    metadata: {
      apiName: "verifiedBy",
      displayName: "verifiedBy",
      pluralDisplayName: "verifiedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionImportLog = defineCreateObjectAction({
  objectType: objDatomLog,
  apiName: "import-log",
  displayName: "Import Log",
  description: "Import a new Datom log from pasted EDN lines (max 2M chars) into local storage under key itonami.explorer.v1.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logLabel: reqStr(),
    transactionCount: reqInt(),
    rawSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyChain = defineCreateObjectAction({
  objectType: objChainVerification,
  apiName: "verify-chain",
  displayName: "Verify Chain",
  description: "Recompute all CIDs from datoms and previous CIDs, detecting any tampering from the first mismatch onward.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logEntityId: reqStr(),
    verifiedCount: reqInt(),
    failedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBrowseEntity = defineCreateObjectAction({
  objectType: objExplorerEntity,
  apiName: "browse-entity",
  displayName: "Browse Entity",
  description: "Reconstruct and display all EAVT facts for a given entity from the verified log.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    attributeCount: reqInt(),
    lastModifiedTx: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQueryByAttribute = defineCreateObjectAction({
  objectType: objAttributeQuery,
  apiName: "query-by-attribute",
  displayName: "Query by Attribute",
  description: "Search Datoms by attribute keyword (e.g. :actor/status) with optional value filter, returning matching entities.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryLabel: reqStr(),
    attributeFilter: reqStr(),
    valueFilter: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionListLogs = defineCreateObjectAction({
  objectType: objDatomLog,
  apiName: "list-logs",
  displayName: "List Logs",
  description: "Enumerate all Datom logs currently stored in local storage for the explorer.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logLabel: reqStr(),
    transactionCount: reqInt(),
    rawSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
