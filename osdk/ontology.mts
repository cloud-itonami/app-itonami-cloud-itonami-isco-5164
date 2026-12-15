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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-5164 under ADR-2608130100 and ADR-0093.",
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

export const objGroomingSession = defineObject({
  apiName: "GroomingSession",
  displayName: "Grooming Session",
  pluralDisplayName: "Grooming Sessions",
  description: "A booked grooming appointment for an animal, tracking the full lifecycle from booking through completion.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    durationMinutes: int(),
    notes: str(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalRecord = defineObject({
  apiName: "AnimalRecord",
  displayName: "Animal Record",
  pluralDisplayName: "Animal Records",
  description: "Persistent health and behavioral profile for a pet under the practice's care.",
  primaryKeyPropertyApiName: "animalId",
  titlePropertyApiName: "animalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    animalId: str(),
    species: str(),
    breed: str(),
    temperament: str(),
    lastHealthCheck: ts(),
    isNeutered: bool(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGroomingRobot = defineObject({
  apiName: "GroomingRobot",
  displayName: "Grooming-Support Robot",
  pluralDisplayName: "Grooming-Support Robots",
  description: "Autonomous grooming-support robot that performs supply setup, coat brushing, and cleanup tasks under governor gating.",
  primaryKeyPropertyApiName: "robotId",
  titlePropertyApiName: "robotId",
  implementsInterfaces: interfaceMapping,
  properties: {
    robotId: str(),
    model: str(),
    batteryLevel: dbl(),
    lastMaintenance: ts(),
    isOperational: bool(),
    firmwareVersion: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPetCareGovernor = defineObject({
  apiName: "PetCareGovernor",
  displayName: "Pet Care Governor",
  pluralDisplayName: "Pet Care Governors",
  description: "Independent governance layer that gates robot actions; never dispatches hardware itself but requires human sign-off for high-risk or safety-critical operations.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governanceLevel: str(),
    humanSignOffRequired: bool(),
    lastAudit: ts(),
    activePolicies: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyInventory = defineObject({
  apiName: "SupplyInventory",
  displayName: "Supply Inventory",
  pluralDisplayName: "Supply Inventorys",
  description: "Inventory record for grooming supplies and consumables used in the practice.",
  primaryKeyPropertyApiName: "supplyId",
  titlePropertyApiName: "supplyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    supplyId: str(),
    supplyName: str(),
    quantityOnHand: int(),
    reorderThreshold: int(),
    lastRestock: ts(),
    unitCost: dbl(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "Immutable record of a governance decision or action taken within the practice, ensuring traceability.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    governorDecision: str(),
    timestamp: ts(),
    isSafetyCritical: bool(),
    actorId: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionForAnimal = defineLink({
  apiName: "sessionForAnimal",
  one: {
    object: objGroomingSession,
    metadata: {
      apiName: "animalRecord",
      displayName: "animalRecord",
      pluralDisplayName: "animalRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimalRecord,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkRobotAssignedToSession = defineLink({
  apiName: "robotAssignedToSession",
  one: {
    object: objGroomingRobot,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroomingSession,
    metadata: {
      apiName: "robot",
      displayName: "robot",
      pluralDisplayName: "robot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "robotId",
});

export const linkGovernorGatesRobot = defineLink({
  apiName: "governorGatesRobot",
  one: {
    object: objPetCareGovernor,
    metadata: {
      apiName: "robots",
      displayName: "robots",
      pluralDisplayName: "robots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGroomingRobot,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkGovernorAuditsEntry = defineLink({
  apiName: "governorAuditsEntry",
  one: {
    object: objPetCareGovernor,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkSessionConsumesSupply = defineLink({
  apiName: "sessionConsumesSupply",
  one: {
    object: objGroomingSession,
    metadata: {
      apiName: "supplies",
      displayName: "supplies",
      pluralDisplayName: "supplies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyInventory,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionBookGroomingSession = defineCreateObjectAction({
  objectType: objGroomingSession,
  apiName: "book-grooming-session",
  displayName: "Book Grooming Session",
  description: "Create a new grooming session booking for an animal, scheduling start and end times.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotTask = defineCreateObjectAction({
  objectType: objGroomingRobot,
  apiName: "dispatch-robot-task",
  displayName: "Dispatch Robot Task",
  description: "Propose a robot task (supply setup, coat brushing, or cleanup) for governor review before execution.",
  status: "active",
  parameterConfiguration: {
    robotId: reqStr(),
    model: reqStr(),
    batteryLevel: reqDbl(),
    lastMaintenance: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorAction = defineCreateObjectAction({
  objectType: objPetCareGovernor,
  apiName: "approve-governor-action",
  displayName: "Approve Governor Action",
  description: "Human sign-off for a high-risk or safety-critical action proposed by the grooming actor.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governanceLevel: reqStr(),
    humanSignOffRequired: reqBool(),
    lastAudit: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRestockSupply = defineCreateObjectAction({
  objectType: objSupplyInventory,
  apiName: "restock-supply",
  displayName: "Restock Supply",
  description: "Add new stock to a supply item when quantity falls below the reorder threshold.",
  status: "active",
  parameterConfiguration: {
    supplyId: reqStr(),
    supplyName: reqStr(),
    quantityOnHand: reqInt(),
    reorderThreshold: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Append an immutable entry to the audit ledger capturing a governance decision or action outcome.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    governorDecision: reqStr(),
    timestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
