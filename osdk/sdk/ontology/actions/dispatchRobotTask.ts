import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchRobotTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevel: {
      displayName: 'BatteryLevel';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    firmwareVersion: {
      displayName: 'FirmwareVersion';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenance: {
      displayName: 'LastMaintenance';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    model: {
      displayName: 'Model';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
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
  };

  /**
   * Propose a robot task (supply setup, coat brushing, or cleanup) for governor review before execution.
   */
  export interface Params {
    readonly batteryLevel: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly firmwareVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenance: ActionParam.PrimitiveType<'timestamp'>;

    readonly model: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Propose a robot task (supply setup, coat brushing, or cleanup) for governor review before execution.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchRobotTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchRobotTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Propose a robot task (supply setup, coat brushing, or cleanup) for governor review before execution.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [firmwareVersion]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastMaintenance
 * @param {ActionParam.PrimitiveType<"string">} model
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchRobotTask extends ActionDefinition<dispatchRobotTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchRobotTask';
    description: 'Propose a robot task (supply setup, coat brushing, or cleanup) for governor review before execution.';
    displayName: 'Dispatch Robot Task';
    modifiedEntities: {
      GroomingRobot: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchRobotTask.ParamsDefinition;
    rid: 'ri.action.dispatch-robot-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-robot-task';

    signatures: dispatchRobotTask.Signatures;
  };
  apiName: 'dispatchRobotTask';
  type: 'action';
  unsanitizedApiName: 'dispatch-robot-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchRobotTask: dispatchRobotTask = {
  apiName: 'dispatchRobotTask',
  type: 'action',
  unsanitizedApiName: 'dispatch-robot-task',
  osdkMetadata: $osdkMetadata,
};
