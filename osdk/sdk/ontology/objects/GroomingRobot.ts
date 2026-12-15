import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GroomingSession } from './GroomingSession.js';
import type { PetCareGovernor } from './PetCareGovernor.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GroomingRobot {
  export type PropertyKeys =
    | 'batteryLevel'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'firmwareVersion'
    | 'governanceStatus'
    | 'governorId'
    | 'isOperational'
    | 'lastMaintenance'
    | 'model'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governor: $SingleLinkAccessor<PetCareGovernor>;
    readonly sessions: GroomingSession.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatteryLevel'
     */
    readonly batteryLevel: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FirmwareVersion'
     */
    readonly firmwareVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernorId'
     */
    readonly governorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsOperational'
     */
    readonly isOperational: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastMaintenance'
     */
    readonly lastMaintenance: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Model'
     */
    readonly model: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GroomingRobot, GroomingRobot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroomingRobot.Props = keyof GroomingRobot.Props,
  > = $Osdk.Instance<GroomingRobot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GroomingRobot.Props = keyof GroomingRobot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GroomingRobot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GroomingRobot';
  primaryKeyApiName: 'robotId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GroomingRobot.ObjectSet;
    props: GroomingRobot.Props;
    linksType: GroomingRobot.Links;
    strictProps: GroomingRobot.StrictProps;
    requiredProps: 'robotId';
    apiName: 'GroomingRobot';
    description: 'Autonomous grooming-support robot that performs supply setup, coat brushing, and cleanup tasks under governor gating.';
    displayName: 'Grooming-Support Robot';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      governor: $ObjectMetadata.Link<PetCareGovernor, false>;
      sessions: $ObjectMetadata.Link<GroomingSession, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'robotId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatteryLevel'
       */
      batteryLevel: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FirmwareVersion'
       */
      firmwareVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernorId'
       */
      governorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsOperational'
       */
      isOperational: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastMaintenance'
       */
      lastMaintenance: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Model'
       */
      model: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GroomingRobot';
    status: 'ACTIVE';
    titleProperty: 'robotId';
    type: 'object';
    visibility: undefined;
  };
}

export const GroomingRobot = {
  type: 'object',
  apiName: 'GroomingRobot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'robotId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GroomingRobot',
  },
} satisfies GroomingRobot & { internalDoNotUseMetadata: { rid: string } } as GroomingRobot;
