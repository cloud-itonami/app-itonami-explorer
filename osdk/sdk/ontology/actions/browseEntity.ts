import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace browseEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributeCount: {
      displayName: 'AttributeCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hasRetraction: {
      displayName: 'HasRetraction';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModifiedTx: {
      displayName: 'LastModifiedTx';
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
   * Reconstruct and display all EAVT facts for a given entity from the verified log.
   */
  export interface Params {
    readonly attributeCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasRetraction?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModifiedTx: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Reconstruct and display all EAVT facts for a given entity from the verified log.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: browseEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<browseEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Reconstruct and display all EAVT facts for a given entity from the verified log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attributeCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasRetraction]
 * @param {ActionParam.PrimitiveType<"integer">} lastModifiedTx
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface browseEntity extends ActionDefinition<browseEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'browseEntity';
    description: 'Reconstruct and display all EAVT facts for a given entity from the verified log.';
    displayName: 'Browse Entity';
    modifiedEntities: {
      ExplorerEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: browseEntity.ParamsDefinition;
    rid: 'ri.action.browse-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'browse-entity';

    signatures: browseEntity.Signatures;
  };
  apiName: 'browseEntity';
  type: 'action';
  unsanitizedApiName: 'browse-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const browseEntity: browseEntity = {
  apiName: 'browseEntity',
  type: 'action',
  unsanitizedApiName: 'browse-entity',
  osdkMetadata: $osdkMetadata,
};
