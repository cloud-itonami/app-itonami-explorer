import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDatomLog = defineObject({
  apiName: "DatomLog",
  displayName: "Datom Log",
  pluralDisplayName: "Datom Logs",
  description: "An imported append-only Datom log collection (one EDN transaction per line) stored locally in the explorer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    logLabel: str(),
    transactionCount: int(),
    importedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatomTransaction = defineObject({
  apiName: "DatomTransaction",
  displayName: "Datom Transaction",
  pluralDisplayName: "Datom Transactions",
  description: "A single transaction within a Datom log, identified by its content-addressed CID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    previousCid: str(),
    datomCount: int(),
    committedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDatom = defineObject({
  apiName: "Datom",
  displayName: "Datom",
  pluralDisplayName: "Datoms",
  description: "A single EAVT fact (entity, attribute, value, transaction) within the Datom store.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityRef: str(),
    attribute: str(),
    value: str(),
    transactionIndex: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExplorerEntity = defineObject({
  apiName: "ExplorerEntity",
  displayName: "Explorer Entity",
  pluralDisplayName: "Explorer Entitys",
  description: "An entity reconstructed from the Datom log, viewable in EAVT form.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityLabel: str(),
    attributeCount: int(),
    lastModifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainVerification = defineObject({
  apiName: "ChainVerification",
  displayName: "Chain Verification",
  pluralDisplayName: "Chain Verifications",
  description: "Result of recomputing all CIDs in a Datom log and checking chain integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verifiedAt: ts(),
    isChainValid: bool(),
    tamperedFromIndex: int(),
    checkedCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttributeQuery = defineObject({
  apiName: "AttributeQuery",
  displayName: "Attribute Query",
  pluralDisplayName: "Attribute Querys",
  description: "A saved attribute-based query against the Datom store, returning matching entities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    queryAttribute: str(),
    queryValue: str(),
    resultCount: int(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLogContainsTransaction = defineLink({
  apiName: "logContainsTransaction",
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

export const linkTransactionContainsDatom = defineLink({
  apiName: "transactionContainsDatom",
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

export const linkDatomRefersToEntity = defineLink({
  apiName: "datomRefersToEntity",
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

export const linkLogHasVerification = defineLink({
  apiName: "logHasVerification",
  one: {
    object: objDatomLog,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainVerification,
    metadata: {
      apiName: "parentLog",
      displayName: "parentLog",
      pluralDisplayName: "parentLog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkQueryTargetsEntity = defineLink({
  apiName: "queryTargetsEntity",
  one: {
    object: objAttributeQuery,
    metadata: {
      apiName: "matchedEntities",
      displayName: "matchedEntities",
      pluralDisplayName: "matchedEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExplorerEntity,
    metadata: {
      apiName: "sourceQuery",
      displayName: "sourceQuery",
      pluralDisplayName: "sourceQuery",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiExplorerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiExplorerGovernedRecords",
      displayName: "itonamiExplorerGovernedRecords",
      pluralDisplayName: "itonamiExplorerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLog,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiExplorerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiExplorerDomainItems",
      displayName: "itonamiExplorerDomainItems",
      pluralDisplayName: "itonamiExplorerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDatomLog,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionImportDatomLog = defineCreateObjectAction({
  objectType: objDatomLog,
  apiName: "import-datom-log",
  displayName: "Import Datom Log",
  description: "Import a new Datom log from pasted EDN text (one transaction per line, max 2 million characters).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logLabel: reqStr(),
    transactionCount: reqInt(),
    importedAt: reqTs(),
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
  description: "Recompute all CIDs in a Datom log and verify chain integrity from genesis to head.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verifiedAt: reqTs(),
    isChainValid: reqBool(),
    tamperedFromIndex: reqInt(),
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
  description: "Retrieve and display all EAVT attributes for a specific entity from the Datom store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityLabel: reqStr(),
    attributeCount: reqInt(),
    lastModifiedAt: reqTs(),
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
  description: "Search the Datom store for entities matching a given attribute keyword and optional value.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    queryAttribute: reqStr(),
    queryValue: reqStr(),
    resultCount: reqInt(),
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
  description: "List all imported Datom log collections with metadata and validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    logLabel: reqStr(),
    transactionCount: reqInt(),
    importedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
