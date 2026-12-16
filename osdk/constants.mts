export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kyoninka" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kyoninka-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kyoninkarobotaxipermit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKyoninka" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kyoninka Robotaxi Permit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for cross-jurisdiction robotaxi legal-deployment permits, statutory filings, safety governance, and social transparency publication." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kyoninkaRobotaxiPermitToRepositoryAnchor",
    "fromObject": "RobotaxiOrganism",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kyoninkaRobotaxiPermitToCanonicalParent",
    "fromObject": "RobotaxiOrganism",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/kyoninka-robotaxi-permit-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RobotaxiOrganism": "entityId",
  "KyoninkaPermit": "entityId",
  "SafetyGovernor": "entityId",
  "DeploymentProcedure": "entityId",
  "StatutoryFiling": "entityId",
  "SocialPublication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-permit": {
    "objectType": "KyoninkaPermit",
    "primaryKey": "entityId"
  },
  "approve-deployment-procedure": {
    "objectType": "DeploymentProcedure",
    "primaryKey": "entityId"
  },
  "submit-statutory-filing": {
    "objectType": "StatutoryFiling",
    "primaryKey": "entityId"
  },
  "publish-transparency-record": {
    "objectType": "SocialPublication",
    "primaryKey": "entityId"
  },
  "activate-safety-governor": {
    "objectType": "SafetyGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
