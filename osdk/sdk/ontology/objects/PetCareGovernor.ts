import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GroomingRobot } from './GroomingRobot.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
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

export namespace PetCareGovernor {
  export type PropertyKeys =
    | 'activePolicies'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceLevel'
    | 'governanceStatus'
    | 'governorId'
    | 'humanSignOffRequired'
    | 'lastAudit'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly entries: AuditLedgerEntry.ObjectSet;
    readonly robots: GroomingRobot.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActivePolicies'
     */
    readonly activePolicies: $PropType['integer'] | undefined;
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
     *   display name: 'GovernanceLevel'
     */
    readonly governanceLevel: $PropType['string'] | undefined;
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
    readonly governorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'HumanSignOffRequired'
     */
    readonly humanSignOffRequired: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastAudit'
     */
    readonly lastAudit: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<PetCareGovernor, PetCareGovernor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetCareGovernor.Props = keyof PetCareGovernor.Props,
  > = $Osdk.Instance<PetCareGovernor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PetCareGovernor.Props = keyof PetCareGovernor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PetCareGovernor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PetCareGovernor';
  primaryKeyApiName: 'governorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PetCareGovernor.ObjectSet;
    props: PetCareGovernor.Props;
    linksType: PetCareGovernor.Links;
    strictProps: PetCareGovernor.StrictProps;
    requiredProps: 'governorId';
    apiName: 'PetCareGovernor';
    description: 'Independent governance layer that gates robot actions; never dispatches hardware itself but requires human sign-off for high-risk or safety-critical operations.';
    displayName: 'Pet Care Governor';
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
      entries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      robots: $ObjectMetadata.Link<GroomingRobot, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'governorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActivePolicies'
       */
      activePolicies: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernanceLevel'
       */
      governanceLevel: $PropertyDef<'string', 'nullable', 'single'>;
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
      governorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'HumanSignOffRequired'
       */
      humanSignOffRequired: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastAudit'
       */
      lastAudit: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.PetCareGovernor';
    status: 'ACTIVE';
    titleProperty: 'governorId';
    type: 'object';
    visibility: undefined;
  };
}

export const PetCareGovernor = {
  type: 'object',
  apiName: 'PetCareGovernor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'governorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PetCareGovernor',
  },
} satisfies PetCareGovernor & { internalDoNotUseMetadata: { rid: string } } as PetCareGovernor;
