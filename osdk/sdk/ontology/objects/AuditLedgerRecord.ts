import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryPhase } from './MarketEntryPhase.js';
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

export namespace AuditLedgerRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eventType'
    | 'executionMode'
    | 'governanceStatus'
    | 'isImmutable'
    | 'ledgerRecordId'
    | 'payloadHash'
    | 'phaseId'
    | 'recordedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly phase: $SingleLinkAccessor<MarketEntryPhase>;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventType'
     */
    readonly eventType: $PropType['string'] | undefined;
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
     *   display name: 'IsImmutable'
     */
    readonly isImmutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LedgerRecordId'
     */
    readonly ledgerRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PayloadHash'
     */
    readonly payloadHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecordedAt'
     */
    readonly recordedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AuditLedgerRecord, AuditLedgerRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditLedgerRecord.Props = keyof AuditLedgerRecord.Props,
  > = $Osdk.Instance<AuditLedgerRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuditLedgerRecord.Props = keyof AuditLedgerRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuditLedgerRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuditLedgerRecord';
  primaryKeyApiName: 'ledgerRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuditLedgerRecord.ObjectSet;
    props: AuditLedgerRecord.Props;
    linksType: AuditLedgerRecord.Links;
    strictProps: AuditLedgerRecord.StrictProps;
    requiredProps: 'ledgerRecordId';
    apiName: 'AuditLedgerRecord';
    description: 'An append-only record in the audit ledger (store.cljk) capturing state transitions, governor evaluations, and LLM advisor interactions.';
    displayName: 'Audit Ledger Record';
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
      phase: $ObjectMetadata.Link<MarketEntryPhase, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ledgerRecordId';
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventType'
       */
      eventType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsImmutable'
       */
      isImmutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LedgerRecordId'
       */
      ledgerRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PayloadHash'
       */
      payloadHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecordedAt'
       */
      recordedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.AuditLedgerRecord';
    status: 'ACTIVE';
    titleProperty: 'ledgerRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuditLedgerRecord = {
  type: 'object',
  apiName: 'AuditLedgerRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ledgerRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuditLedgerRecord',
  },
} satisfies AuditLedgerRecord & { internalDoNotUseMetadata: { rid: string } } as AuditLedgerRecord;
