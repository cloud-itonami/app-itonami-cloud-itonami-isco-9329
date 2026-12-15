export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-9329" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-932-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.manufacturinglaboursupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco9329" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-9329 Manufacturing Labour Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "An auditable ontology for an independent, self-employed manufacturing support labour practice covering work assignments, safety briefings, task handoffs, and incident reporting, governed by an indepen" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/manufacturing-labour-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkAssignment": "entityId",
  "SafetyBriefing": "entityId",
  "TaskHandoff": "entityId",
  "SafetyIncident": "entityId",
  "LabourPractice": "entityId",
  "GovernorSeal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-work-assignment": {
    "objectType": "WorkAssignment",
    "primaryKey": "entityId"
  },
  "acknowledge-safety-briefing": {
    "objectType": "SafetyBriefing",
    "primaryKey": "entityId"
  },
  "record-task-handoff": {
    "objectType": "TaskHandoff",
    "primaryKey": "entityId"
  },
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "apply-governor-seal": {
    "objectType": "GovernorSeal",
    "primaryKey": "entityId"
  },
  "close-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
