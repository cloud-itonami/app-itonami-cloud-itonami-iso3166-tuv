import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyJurisdictionDossier {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dossierId: {
      displayName: 'DossierId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dossierVerifiedAt: {
      displayName: 'DossierVerifiedAt';
      multiplicity: false;
      nullable: true;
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
    governorCheckCount: {
      displayName: 'GovernorCheckCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    iso3166Code: {
      displayName: 'Iso3166Code';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionName: {
      displayName: 'JurisdictionName';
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
   * Re-verifies the jurisdiction dossier against official government sources (finance.gov.tv, tuvalu-legislation.tv) and updates the verification timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dossierId: ActionParam.PrimitiveType<'string'>;

    readonly dossierVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorCheckCount: ActionParam.PrimitiveType<'integer'>;

    readonly iso3166Code: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies the jurisdiction dossier against official government sources (finance.gov.tv, tuvalu-legislation.tv) and updates the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyJurisdictionDossier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyJurisdictionDossier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies the jurisdiction dossier against official government sources (finance.gov.tv, tuvalu-legislation.tv) and updates the verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dossierId
 * @param {ActionParam.PrimitiveType<"timestamp">} [dossierVerifiedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} governorCheckCount
 * @param {ActionParam.PrimitiveType<"string">} iso3166Code
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyJurisdictionDossier extends ActionDefinition<verifyJurisdictionDossier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyJurisdictionDossier';
    description: 'Re-verifies the jurisdiction dossier against official government sources (finance.gov.tv, tuvalu-legislation.tv) and updates the verification timestamp.';
    displayName: 'Verify Jurisdiction Dossier';
    modifiedEntities: {
      JurisdictionDossier: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyJurisdictionDossier.ParamsDefinition;
    rid: 'ri.action.verify-jurisdiction-dossier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-jurisdiction-dossier';

    signatures: verifyJurisdictionDossier.Signatures;
  };
  apiName: 'verifyJurisdictionDossier';
  type: 'action';
  unsanitizedApiName: 'verify-jurisdiction-dossier';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyJurisdictionDossier: verifyJurisdictionDossier = {
  apiName: 'verifyJurisdictionDossier',
  type: 'action',
  unsanitizedApiName: 'verify-jurisdiction-dossier',
  osdkMetadata: $osdkMetadata,
};
