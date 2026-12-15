export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tuv" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tuvmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tuv" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tuvalu Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Tuvalu's public-sector market-entry and procurement compliance service, modelling the Governor checks, market-entry phases, regulatory registry, and append-only audit ledger for ISO 3166" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tuv-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryPhase": "phaseId",
  "GovernorCheck": "checkId",
  "RegulatoryRegistryEntry": "registryEntryId",
  "AuditLedgerRecord": "ledgerRecordId",
  "JurisdictionDossier": "dossierId",
  "MarketEntryAdvisorResponse": "advisorResponseId"
} as const;
export const ACTION_BINDINGS = {
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "phaseId"
  },
  "evaluate-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "checkId"
  },
  "register-market-entry-entity": {
    "objectType": "RegulatoryRegistryEntry",
    "primaryKey": "registryEntryId"
  },
  "append-audit-ledger-record": {
    "objectType": "AuditLedgerRecord",
    "primaryKey": "ledgerRecordId"
  },
  "verify-jurisdiction-dossier": {
    "objectType": "JurisdictionDossier",
    "primaryKey": "dossierId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
