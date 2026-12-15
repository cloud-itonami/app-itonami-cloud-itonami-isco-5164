export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-5164" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-516-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.petcarepracticeisco5164" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco5164" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Pet Care Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an ISCO-08 5164 pet grooming practice where a grooming-support robot performs supply setup and cleanup under a governor-gated actor, keeping service and health records in-house." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pet-care-practice-isco-5164-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GroomingSession": "sessionId",
  "AnimalRecord": "animalId",
  "GroomingRobot": "robotId",
  "PetCareGovernor": "governorId",
  "SupplyInventory": "supplyId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "book-grooming-session": {
    "objectType": "GroomingSession",
    "primaryKey": "sessionId"
  },
  "dispatch-robot-task": {
    "objectType": "GroomingRobot",
    "primaryKey": "robotId"
  },
  "approve-governor-action": {
    "objectType": "PetCareGovernor",
    "primaryKey": "governorId"
  },
  "restock-supply": {
    "objectType": "SupplyInventory",
    "primaryKey": "supplyId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
