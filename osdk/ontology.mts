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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-9329 under ADR-2608130100 and ADR-0093.",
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

export const objWorkAssignment = defineObject({
  apiName: "WorkAssignment",
  displayName: "Work Assignment",
  pluralDisplayName: "Work Assignments",
  description: "A logged work-assignment record for a manufacturing support task performed by the practitioner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    actualStart: ts(),
    actualEnd: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyBriefing = defineObject({
  apiName: "SafetyBriefing",
  displayName: "Safety Briefing",
  pluralDisplayName: "Safety Briefings",
  description: "A safety-briefing acknowledgment record tied to a specific work assignment or site visit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    briefingTopic: str(),
    acknowledgedAt: ts(),
    acknowledged: bool(),
    hazardsIdentified: str(),
    ppeRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaskHandoff = defineObject({
  apiName: "TaskHandoff",
  displayName: "Task Handoff",
  pluralDisplayName: "Task Handoffs",
  description: "A record of a task being handed off between shifts, sites, or work phases within the manufacturing support workflow.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffReason: str(),
    handoffTimestamp: ts(),
    notes: str(),
    completedPortion: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A report of a safety incident or near-miss that occurred during manufacturing support work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    occurredAt: ts(),
    reportedAt: ts(),
    description: str(),
    injuryCount: int(),
    resolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLabourPractice = defineObject({
  apiName: "LabourPractice",
  displayName: "Labour Practice",
  pluralDisplayName: "Labour Practices",
  description: "The independent manufacturing support labour practice entity representing the self-employed practitioner's business.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    practiceName: str(),
    iscoCode: str(),
    licenseType: str(),
    foundedAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorSeal = defineObject({
  apiName: "GovernorSeal",
  displayName: "Governor Seal",
  pluralDisplayName: "Governor Seals",
  description: "An independent governor seal attesting to the integrity and auditability of a set of records within the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sealTimestamp: ts(),
    sealVersion: str(),
    recordsSealed: int(),
    integrityHash: str(),
    tamperDetected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPracticeWorkAssignments = defineLink({
  apiName: "practiceWorkAssignments",
  one: {
    object: objLabourPractice,
    metadata: {
      apiName: "workAssignments",
      displayName: "workAssignments",
      pluralDisplayName: "workAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkAssignment,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentSafetyBriefings = defineLink({
  apiName: "assignmentSafetyBriefings",
  one: {
    object: objWorkAssignment,
    metadata: {
      apiName: "safetyBriefings",
      displayName: "safetyBriefings",
      pluralDisplayName: "safetyBriefings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyBriefing,
    metadata: {
      apiName: "workAssignment",
      displayName: "workAssignment",
      pluralDisplayName: "workAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentTaskHandoffs = defineLink({
  apiName: "assignmentTaskHandoffs",
  one: {
    object: objWorkAssignment,
    metadata: {
      apiName: "taskHandoffs",
      displayName: "taskHandoffs",
      pluralDisplayName: "taskHandoffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaskHandoff,
    metadata: {
      apiName: "workAssignment",
      displayName: "workAssignment",
      pluralDisplayName: "workAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeSafetyIncidents = defineLink({
  apiName: "practiceSafetyIncidents",
  one: {
    object: objLabourPractice,
    metadata: {
      apiName: "safetyIncidents",
      displayName: "safetyIncidents",
      pluralDisplayName: "safetyIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPracticeGovernorSeals = defineLink({
  apiName: "practiceGovernorSeals",
  one: {
    object: objLabourPractice,
    metadata: {
      apiName: "governorSeals",
      displayName: "governorSeals",
      pluralDisplayName: "governorSeals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorSeal,
    metadata: {
      apiName: "practice",
      displayName: "practice",
      pluralDisplayName: "practice",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogWorkAssignment = defineCreateObjectAction({
  objectType: objWorkAssignment,
  apiName: "log-work-assignment",
  displayName: "Log Work Assignment",
  description: "Create or update a work assignment record for a manufacturing support task, capturing scheduled and actual times.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeSafetyBriefing = defineCreateObjectAction({
  objectType: objSafetyBriefing,
  apiName: "acknowledge-safety-briefing",
  displayName: "Acknowledge Safety Briefing",
  description: "Record the practitioner's acknowledgment of a safety briefing, setting the acknowledged flag and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    briefingTopic: reqStr(),
    acknowledgedAt: reqTs(),
    acknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTaskHandoff = defineCreateObjectAction({
  objectType: objTaskHandoff,
  apiName: "record-task-handoff",
  displayName: "Record Task Handoff",
  description: "Log a task handoff event with reason, notes, and completion percentage for shift or scope transitions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffReason: reqStr(),
    handoffTimestamp: reqTs(),
    notes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReportSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "report-safety-incident",
  displayName: "Report Safety Incident",
  description: "File a new safety incident or near-miss report with classification, description, and injury count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApplyGovernorSeal = defineCreateObjectAction({
  objectType: objGovernorSeal,
  apiName: "apply-governor-seal",
  displayName: "Apply Governor Seal",
  description: "Seal a set of practice records under the independent governor, computing an integrity hash and recording the seal.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sealTimestamp: reqTs(),
    sealVersion: reqStr(),
    recordsSealed: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "close-safety-incident",
  displayName: "Close Safety Incident",
  description: "Mark a previously reported safety incident as resolved and closed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    occurredAt: reqTs(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
