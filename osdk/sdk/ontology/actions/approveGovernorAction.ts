import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernorAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activePolicies: {
      displayName: 'ActivePolicies';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    humanSignOffRequired: {
      displayName: 'HumanSignOffRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastAudit: {
      displayName: 'LastAudit';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Human sign-off for a high-risk or safety-critical action proposed by the grooming actor.
   */
  export interface Params {
    readonly activePolicies?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly humanSignOffRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly lastAudit: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Human sign-off for a high-risk or safety-critical action proposed by the grooming actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernorAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernorAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Human sign-off for a high-risk or safety-critical action proposed by the grooming actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [activePolicies]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"boolean">} humanSignOffRequired
 * @param {ActionParam.PrimitiveType<"timestamp">} lastAudit
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernorAction extends ActionDefinition<approveGovernorAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernorAction';
    description: 'Human sign-off for a high-risk or safety-critical action proposed by the grooming actor.';
    displayName: 'Approve Governor Action';
    modifiedEntities: {
      PetCareGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernorAction.ParamsDefinition;
    rid: 'ri.action.approve-governor-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governor-action';

    signatures: approveGovernorAction.Signatures;
  };
  apiName: 'approveGovernorAction';
  type: 'action';
  unsanitizedApiName: 'approve-governor-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernorAction: approveGovernorAction = {
  apiName: 'approveGovernorAction',
  type: 'action',
  unsanitizedApiName: 'approve-governor-action',
  osdkMetadata: $osdkMetadata,
};
