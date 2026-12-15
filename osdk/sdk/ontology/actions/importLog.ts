import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace importLog {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    importedAt: {
      displayName: 'ImportedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logLabel: {
      displayName: 'LogLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rawSizeBytes: {
      displayName: 'RawSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    transactionCount: {
      displayName: 'TransactionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Import a new Datom log from pasted EDN lines (max 2M chars) into local storage under key itonami.explorer.v1.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly importedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logLabel: ActionParam.PrimitiveType<'string'>;

    readonly rawSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly transactionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Import a new Datom log from pasted EDN lines (max 2M chars) into local storage under key itonami.explorer.v1.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: importLog.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<importLog.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Import a new Datom log from pasted EDN lines (max 2M chars) into local storage under key itonami.explorer.v1.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [importedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logLabel
 * @param {ActionParam.PrimitiveType<"integer">} rawSizeBytes
 * @param {ActionParam.PrimitiveType<"integer">} transactionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface importLog extends ActionDefinition<importLog.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'importLog';
    description: 'Import a new Datom log from pasted EDN lines (max 2M chars) into local storage under key itonami.explorer.v1.';
    displayName: 'Import Log';
    modifiedEntities: {
      DatomLog: {
        created: true;
        modified: false;
      };
    };
    parameters: importLog.ParamsDefinition;
    rid: 'ri.action.import-log';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'import-log';

    signatures: importLog.Signatures;
  };
  apiName: 'importLog';
  type: 'action';
  unsanitizedApiName: 'import-log';
  osdkMetadata: typeof $osdkMetadata;
}

export const importLog: importLog = {
  apiName: 'importLog',
  type: 'action',
  unsanitizedApiName: 'import-log',
  osdkMetadata: $osdkMetadata,
};
