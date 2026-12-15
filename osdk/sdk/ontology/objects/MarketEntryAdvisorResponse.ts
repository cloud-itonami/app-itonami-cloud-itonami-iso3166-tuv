import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { RegulatoryRegistryEntry } from './RegulatoryRegistryEntry.js';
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

export namespace MarketEntryAdvisorResponse {
  export type PropertyKeys =
    | 'advisorResponseId'
    | 'advisoryText'
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'generatedAt'
    | 'governanceStatus'
    | 'registryEntryId'
    | 'requiresHumanReview'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registryEntry: $SingleLinkAccessor<RegulatoryRegistryEntry>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdvisorResponseId'
     */
    readonly advisorResponseId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AdvisoryText'
     */
    readonly advisoryText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'GeneratedAt'
     */
    readonly generatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistryEntryId'
     */
    readonly registryEntryId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresHumanReview'
     */
    readonly requiresHumanReview: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<MarketEntryAdvisorResponse, MarketEntryAdvisorResponse.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryAdvisorResponse.Props = keyof MarketEntryAdvisorResponse.Props,
  > = $Osdk.Instance<MarketEntryAdvisorResponse, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MarketEntryAdvisorResponse.Props = keyof MarketEntryAdvisorResponse.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MarketEntryAdvisorResponse extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MarketEntryAdvisorResponse';
  primaryKeyApiName: 'advisorResponseId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MarketEntryAdvisorResponse.ObjectSet;
    props: MarketEntryAdvisorResponse.Props;
    linksType: MarketEntryAdvisorResponse.Links;
    strictProps: MarketEntryAdvisorResponse.StrictProps;
    requiredProps: 'advisorResponseId';
    apiName: 'MarketEntryAdvisorResponse';
    description: 'A response from the MarketEntry-LLM mock advisor (marketentryllm.cljk) providing guidance on compliance requirements for a given market-entry scenario.';
    displayName: 'Market-Entry Advisor Response';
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
      registryEntry: $ObjectMetadata.Link<RegulatoryRegistryEntry, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'advisorResponseId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdvisorResponseId'
       */
      advisorResponseId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AdvisoryText'
       */
      advisoryText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'GeneratedAt'
       */
      generatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistryEntryId'
       */
      registryEntryId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresHumanReview'
       */
      requiresHumanReview: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.MarketEntryAdvisorResponse';
    status: 'ACTIVE';
    titleProperty: 'advisorResponseId';
    type: 'object';
    visibility: undefined;
  };
}

export const MarketEntryAdvisorResponse = {
  type: 'object',
  apiName: 'MarketEntryAdvisorResponse',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'advisorResponseId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MarketEntryAdvisorResponse',
  },
} satisfies MarketEntryAdvisorResponse & { internalDoNotUseMetadata: { rid: string } } as MarketEntryAdvisorResponse;
