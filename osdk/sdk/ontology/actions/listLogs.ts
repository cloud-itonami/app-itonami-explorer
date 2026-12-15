import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace listLogs {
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
   * Enumerate all Datom logs currently stored in local storage for the explorer.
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
     * Enumerate all Datom logs currently stored in local storage for the explorer.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: listLogs.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<listLogs.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enumerate all Datom logs currently stored in local storage for the explorer.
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
export interface listLogs extends ActionDefinition<listLogs.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'listLogs';
    description: 'Enumerate all Datom logs currently stored in local storage for the explorer.';
    displayName: 'List Logs';
    modifiedEntities: {
      DatomLog: {
        created: true;
        modified: false;
      };
    };
    parameters: listLogs.ParamsDefinition;
    rid: 'ri.action.list-logs';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'list-logs';

    signatures: listLogs.Signatures;
  };
  apiName: 'listLogs';
  type: 'action';
  unsanitizedApiName: 'list-logs';
  osdkMetadata: typeof $osdkMetadata;
}

export const listLogs: listLogs = {
  apiName: 'listLogs',
  type: 'action',
  unsanitizedApiName: 'list-logs',
  osdkMetadata: $osdkMetadata,
};
