import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorCheck } from './GovernorCheck.js';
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

export namespace JurisdictionDossier {
  export type PropertyKeys =
    | 'createdAt'
    | 'dossierId'
    | 'dossierVerifiedAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorCheckCount'
    | 'iso3166Code'
    | 'jurisdictionName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorChecks: GovernorCheck.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DossierId'
     */
    readonly dossierId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DossierVerifiedAt'
     */
    readonly dossierVerifiedAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernorCheckCount'
     */
    readonly governorCheckCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Iso3166Code'
     */
    readonly iso3166Code: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionName'
     */
    readonly jurisdictionName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<JurisdictionDossier, JurisdictionDossier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionDossier.Props = keyof JurisdictionDossier.Props,
  > = $Osdk.Instance<JurisdictionDossier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JurisdictionDossier.Props = keyof JurisdictionDossier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JurisdictionDossier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JurisdictionDossier';
  primaryKeyApiName: 'dossierId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JurisdictionDossier.ObjectSet;
    props: JurisdictionDossier.Props;
    linksType: JurisdictionDossier.Links;
    strictProps: JurisdictionDossier.StrictProps;
    requiredProps: 'dossierId';
    apiName: 'JurisdictionDossier';
    description: 'The verified regulatory dossier for a jurisdiction (TUV), sourced from official government domains and WIPO Lex, as defined in facts.cljk.';
    displayName: 'Jurisdiction Dossier';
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
      governorChecks: $ObjectMetadata.Link<GovernorCheck, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'dossierId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DossierId'
       */
      dossierId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DossierVerifiedAt'
       */
      dossierVerifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernorCheckCount'
       */
      governorCheckCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Iso3166Code'
       */
      iso3166Code: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionName'
       */
      jurisdictionName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.JurisdictionDossier';
    status: 'ACTIVE';
    titleProperty: 'dossierId';
    type: 'object';
    visibility: undefined;
  };
}

export const JurisdictionDossier = {
  type: 'object',
  apiName: 'JurisdictionDossier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'dossierId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JurisdictionDossier',
  },
} satisfies JurisdictionDossier & { internalDoNotUseMetadata: { rid: string } } as JurisdictionDossier;
