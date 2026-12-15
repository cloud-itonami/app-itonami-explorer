import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace queryByAttribute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attributeFilter: {
      displayName: 'AttributeFilter';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    queryLabel: {
      displayName: 'QueryLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resultCount: {
      displayName: 'ResultCount';
      multiplicity: false;
      nullable: true;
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
    valueFilter: {
      displayName: 'ValueFilter';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Search Datoms by attribute keyword (e.g. :actor/status) with optional value filter, returning matching entities.
   */
  export interface Params {
    readonly attributeFilter: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly queryLabel: ActionParam.PrimitiveType<'string'>;

    readonly resultCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly valueFilter: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Search Datoms by attribute keyword (e.g. :actor/status) with optional value filter, returning matching entities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: queryByAttribute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<queryByAttribute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Search Datoms by attribute keyword (e.g. :actor/status) with optional value filter, returning matching entities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attributeFilter
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} queryLabel
 * @param {ActionParam.PrimitiveType<"integer">} [resultCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} valueFilter
 */
export interface queryByAttribute extends ActionDefinition<queryByAttribute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'queryByAttribute';
    description: 'Search Datoms by attribute keyword (e.g. :actor/status) with optional value filter, returning matching entities.';
    displayName: 'Query by Attribute';
    modifiedEntities: {
      AttributeQuery: {
        created: true;
        modified: false;
      };
    };
    parameters: queryByAttribute.ParamsDefinition;
    rid: 'ri.action.query-by-attribute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'query-by-attribute';

    signatures: queryByAttribute.Signatures;
  };
  apiName: 'queryByAttribute';
  type: 'action';
  unsanitizedApiName: 'query-by-attribute';
  osdkMetadata: typeof $osdkMetadata;
}

export const queryByAttribute: queryByAttribute = {
  apiName: 'queryByAttribute',
  type: 'action',
  unsanitizedApiName: 'query-by-attribute',
  osdkMetadata: $osdkMetadata,
};
