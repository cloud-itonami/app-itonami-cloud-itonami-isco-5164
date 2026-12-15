import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GroomingSession } from './GroomingSession.js';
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

export namespace AnimalRecord {
  export type PropertyKeys =
    | 'animalId'
    | 'breed'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isNeutered'
    | 'lastHealthCheck'
    | 'sessionId'
    | 'species'
    | 'temperament'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sessions: $SingleLinkAccessor<GroomingSession>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnimalId'
     */
    readonly animalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Breed'
     */
    readonly breed: $PropType['string'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsNeutered'
     */
    readonly isNeutered: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastHealthCheck'
     */
    readonly lastHealthCheck: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Species'
     */
    readonly species: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Temperament'
     */
    readonly temperament: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AnimalRecord, AnimalRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalRecord.Props = keyof AnimalRecord.Props,
  > = $Osdk.Instance<AnimalRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalRecord.Props = keyof AnimalRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AnimalRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AnimalRecord';
  primaryKeyApiName: 'animalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AnimalRecord.ObjectSet;
    props: AnimalRecord.Props;
    linksType: AnimalRecord.Links;
    strictProps: AnimalRecord.StrictProps;
    requiredProps: 'animalId';
    apiName: 'AnimalRecord';
    description: "Persistent health and behavioral profile for a pet under the practice's care.";
    displayName: 'Animal Record';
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
      sessions: $ObjectMetadata.Link<GroomingSession, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'animalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnimalId'
       */
      animalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Breed'
       */
      breed: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsNeutered'
       */
      isNeutered: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastHealthCheck'
       */
      lastHealthCheck: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Species'
       */
      species: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Temperament'
       */
      temperament: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AnimalRecord';
    status: 'ACTIVE';
    titleProperty: 'animalId';
    type: 'object';
    visibility: undefined;
  };
}

export const AnimalRecord = {
  type: 'object',
  apiName: 'AnimalRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'animalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AnimalRecord',
  },
} satisfies AnimalRecord & { internalDoNotUseMetadata: { rid: string } } as AnimalRecord;
