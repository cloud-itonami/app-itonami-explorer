import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyChain {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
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
    failedCount: {
      displayName: 'FailedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    firstFailureIndex: {
      displayName: 'FirstFailureIndex';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logEntityId: {
      displayName: 'LogEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    verifiedCount: {
      displayName: 'VerifiedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Recompute all CIDs from datoms and previous CIDs, detecting any tampering from the first mismatch onward.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly failedCount: ActionParam.PrimitiveType<'integer'>;

    readonly firstFailureIndex?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly logEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute all CIDs from datoms and previous CIDs, detecting any tampering from the first mismatch onward.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyChain.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyChain.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute all CIDs from datoms and previous CIDs, detecting any tampering from the first mismatch onward.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} failedCount
 * @param {ActionParam.PrimitiveType<"integer">} [firstFailureIndex]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} logEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} verifiedCount
 */
export interface verifyChain extends ActionDefinition<verifyChain.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyChain';
    description: 'Recompute all CIDs from datoms and previous CIDs, detecting any tampering from the first mismatch onward.';
    displayName: 'Verify Chain';
    modifiedEntities: {
      ChainVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyChain.ParamsDefinition;
    rid: 'ri.action.verify-chain';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-chain';

    signatures: verifyChain.Signatures;
  };
  apiName: 'verifyChain';
  type: 'action';
  unsanitizedApiName: 'verify-chain';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyChain: verifyChain = {
  apiName: 'verifyChain',
  type: 'action',
  unsanitizedApiName: 'verify-chain',
  osdkMetadata: $osdkMetadata,
};
