export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kyoninka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kyoninka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kyoninkarobotaxipermit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKyoninka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kyoninka Robotaxi Legal-Deployment Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the cross-jurisdiction permits, licences, filings and statutory conditions a driverless-taxi service must hold before it may legally carry a passenger on a public road." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kyoninka-robotaxi-permit-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KyoninkaPermit": "entityId",
  "RobotaxiOrganism": "entityId",
  "SafetyGovernor": "entityId",
  "StatutoryFiling": "entityId",
  "DeploymentProcedure": "entityId",
  "SocialPublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-permit": {
    "objectType": "KyoninkaPermit",
    "primaryKey": "entityId"
  },
  "submit-statutory-filing": {
    "objectType": "StatutoryFiling",
    "primaryKey": "entityId"
  },
  "approve-deployment-procedure": {
    "objectType": "DeploymentProcedure",
    "primaryKey": "entityId"
  },
  "activate-safety-governor": {
    "objectType": "SafetyGovernor",
    "primaryKey": "entityId"
  },
  "publish-transparency-record": {
    "objectType": "SocialPublication",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
