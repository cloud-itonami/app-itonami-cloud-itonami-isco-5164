import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace restockSupply {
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
    lastRestock: {
      displayName: 'LastRestock';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    quantityOnHand: {
      displayName: 'QuantityOnHand';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    reorderThreshold: {
      displayName: 'ReorderThreshold';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    supplyId: {
      displayName: 'SupplyId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    supplyName: {
      displayName: 'SupplyName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCost: {
      displayName: 'UnitCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Add new stock to a supply item when quantity falls below the reorder threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRestock?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly quantityOnHand: ActionParam.PrimitiveType<'integer'>;

    readonly reorderThreshold: ActionParam.PrimitiveType<'integer'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly supplyId: ActionParam.PrimitiveType<'string'>;

    readonly supplyName: ActionParam.PrimitiveType<'string'>;

    readonly unitCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Add new stock to a supply item when quantity falls below the reorder threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: restockSupply.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<restockSupply.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Add new stock to a supply item when quantity falls below the reorder threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRestock]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOnHand
 * @param {ActionParam.PrimitiveType<"integer">} reorderThreshold
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} supplyId
 * @param {ActionParam.PrimitiveType<"string">} supplyName
 * @param {ActionParam.PrimitiveType<"double">} [unitCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface restockSupply extends ActionDefinition<restockSupply.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'restockSupply';
    description: 'Add new stock to a supply item when quantity falls below the reorder threshold.';
    displayName: 'Restock Supply';
    modifiedEntities: {
      SupplyInventory: {
        created: true;
        modified: false;
      };
    };
    parameters: restockSupply.ParamsDefinition;
    rid: 'ri.action.restock-supply';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'restock-supply';

    signatures: restockSupply.Signatures;
  };
  apiName: 'restockSupply';
  type: 'action';
  unsanitizedApiName: 'restock-supply';
  osdkMetadata: typeof $osdkMetadata;
}

export const restockSupply: restockSupply = {
  apiName: 'restockSupply',
  type: 'action',
  unsanitizedApiName: 'restock-supply',
  osdkMetadata: $osdkMetadata,
};
