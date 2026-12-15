import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tuv under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry lifecycle for a business entity seeking to operate in Tuvalu, modelled after the phase.cljk state machine.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    registryEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "A single compliance check executed by the market-entry-compliance governor, one of six checks defined in governor.cljk for the TUV jurisdiction.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkName: str(),
    regulatoryReference: str(),
    isBlocking: bool(),
    lastEvaluatedAt: ts(),
    phaseId: str(),
    dossierId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryRegistryEntry = defineObject({
  apiName: "RegulatoryRegistryEntry",
  displayName: "Regulatory Registry Entry",
  pluralDisplayName: "Regulatory Registry Entrys",
  description: "An entry in the market-entry registry (registry.cljk) tracking a business entity's registration status and associated regulatory obligations under Tuvalu law.",
  primaryKeyPropertyApiName: "registryEntryId",
  titlePropertyApiName: "registryEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryEntryId: str(),
    entityName: str(),
    registrationNumber: str(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerRecord = defineObject({
  apiName: "AuditLedgerRecord",
  displayName: "Audit Ledger Record",
  pluralDisplayName: "Audit Ledger Records",
  description: "An append-only record in the audit ledger (store.cljk) capturing state transitions, governor evaluations, and LLM advisor interactions.",
  primaryKeyPropertyApiName: "ledgerRecordId",
  titlePropertyApiName: "ledgerRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerRecordId: str(),
    eventType: str(),
    payloadHash: str(),
    isImmutable: bool(),
    recordedAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionDossier = defineObject({
  apiName: "JurisdictionDossier",
  displayName: "Jurisdiction Dossier",
  pluralDisplayName: "Jurisdiction Dossiers",
  description: "The verified regulatory dossier for a jurisdiction (TUV), sourced from official government domains and WIPO Lex, as defined in facts.cljk.",
  primaryKeyPropertyApiName: "dossierId",
  titlePropertyApiName: "dossierId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dossierId: str(),
    iso3166Code: str(),
    jurisdictionName: str(),
    governorCheckCount: int(),
    dossierVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryAdvisorResponse = defineObject({
  apiName: "MarketEntryAdvisorResponse",
  displayName: "Market-Entry Advisor Response",
  pluralDisplayName: "Market-Entry Advisor Responses",
  description: "A response from the MarketEntry-LLM mock advisor (marketentryllm.cljk) providing guidance on compliance requirements for a given market-entry scenario.",
  primaryKeyPropertyApiName: "advisorResponseId",
  titlePropertyApiName: "advisorResponseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    advisorResponseId: str(),
    advisoryText: str(),
    confidenceScore: dbl(),
    requiresHumanReview: bool(),
    generatedAt: ts(),
    registryEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPhaseContainsGovernorCheck = defineLink({
  apiName: "phaseContainsGovernorCheck",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkRegistryEntryTriggersPhase = defineLink({
  apiName: "registryEntryTriggersPhase",
  one: {
    object: objRegulatoryRegistryEntry,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryEntryId",
});

export const linkPhaseProducesAuditRecord = defineLink({
  apiName: "phaseProducesAuditRecord",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "auditRecords",
      displayName: "auditRecords",
      pluralDisplayName: "auditRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerRecord,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const linkDossierDefinesGovernorChecks = defineLink({
  apiName: "dossierDefinesGovernorChecks",
  one: {
    object: objJurisdictionDossier,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheck,
    metadata: {
      apiName: "dossier",
      displayName: "dossier",
      pluralDisplayName: "dossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dossierId",
});

export const linkRegistryEntryRequestsAdvisor = defineLink({
  apiName: "registryEntryRequestsAdvisor",
  one: {
    object: objRegulatoryRegistryEntry,
    metadata: {
      apiName: "advisorResponses",
      displayName: "advisorResponses",
      pluralDisplayName: "advisorResponses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryAdvisorResponse,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryEntryId",
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Transitions a market-entry phase to the next phase in the state graph, appending the transition to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "evaluate-governor-check",
  displayName: "Evaluate Governor Check",
  description: "Runs a single governor compliance check against the current state of a registry entry and records the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkName: reqStr(),
    regulatoryReference: reqStr(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketEntryEntity = defineCreateObjectAction({
  objectType: objRegulatoryRegistryEntry,
  apiName: "register-market-entry-entity",
  displayName: "Register Market-Entry Entity",
  description: "Creates a new regulatory registry entry for a business entity seeking market entry in Tuvalu.",
  status: "active",
  parameterConfiguration: {
    registryEntryId: reqStr(),
    entityName: reqStr(),
    registrationNumber: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerRecord = defineCreateObjectAction({
  objectType: objAuditLedgerRecord,
  apiName: "append-audit-ledger-record",
  displayName: "Append Audit Ledger Record",
  description: "Appends a new immutable record to the append-only audit ledger, ensuring tamper-evident compliance history.",
  status: "active",
  parameterConfiguration: {
    ledgerRecordId: reqStr(),
    eventType: reqStr(),
    payloadHash: reqStr(),
    isImmutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyJurisdictionDossier = defineCreateObjectAction({
  objectType: objJurisdictionDossier,
  apiName: "verify-jurisdiction-dossier",
  displayName: "Verify Jurisdiction Dossier",
  description: "Re-verifies the jurisdiction dossier against official government sources (finance.gov.tv, tuvalu-legislation.tv) and updates the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    dossierId: reqStr(),
    iso3166Code: reqStr(),
    jurisdictionName: reqStr(),
    governorCheckCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
