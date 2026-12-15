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
  description: "Common governed interface for cloud-itonami/app-itonami-kyoninka under ADR-2608130100 and ADR-0093.",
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

export const objKyoninkaPermit = defineObject({
  apiName: "KyoninkaPermit",
  displayName: "Kyoninka Permit",
  pluralDisplayName: "Kyoninka Permits",
  description: "A cross-jurisdiction permit or licence that the robotaxi service must hold before legal operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitCode: str(),
    jurisdiction: str(),
    issuedAt: ts(),
    expiresAt: ts(),
    isActive: bool(),
    issuingAuthority: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRobotaxiOrganism = defineObject({
  apiName: "RobotaxiOrganism",
  displayName: "Robotaxi Organism",
  pluralDisplayName: "Robotaxi Organisms",
  description: "The artificial organism representing the robotaxi service entity that holds and exercises permits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    organismName: str(),
    deploymentPhase: str(),
    governorId: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernor = defineObject({
  apiName: "SafetyGovernor",
  displayName: "SafetyGovernor",
  pluralDisplayName: "SafetyGovernors",
  description: "The governance actor that enforces statutory conditions and safety rules on the robotaxi organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorName: str(),
    enforcedRules: int(),
    lastAuditAt: ts(),
    isEnforcing: bool(),
    jurisdictionScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryFiling = defineObject({
  apiName: "StatutoryFiling",
  displayName: "Statutory Filing",
  pluralDisplayName: "Statutory Filings",
  description: "A regulatory filing or submission required as part of the permit lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingType: str(),
    submittedAt: ts(),
    reviewStatus: str(),
    relatedPermitId: str(),
    reviewerNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentProcedure = defineObject({
  apiName: "DeploymentProcedure",
  displayName: "Deployment Procedure",
  pluralDisplayName: "Deployment Procedures",
  description: "A governed procedure defining the steps required to deploy or transition the robotaxi organism.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureName: str(),
    targetPhase: str(),
    requiredPermits: int(),
    lastExecutedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "An AT Protocol publication (post, feed entry) surfaced by the kyoninka organism for public transparency.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationUri: str(),
    publishedAt: ts(),
    contentHash: str(),
    isPublic: bool(),
    relatedOrganismId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrganismHoldsPermit = defineLink({
  apiName: "organismHoldsPermit",
  one: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "heldPermits",
      displayName: "heldPermits",
      pluralDisplayName: "heldPermits",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKyoninkaPermit,
    metadata: {
      apiName: "holdingOrganism",
      displayName: "holdingOrganism",
      pluralDisplayName: "holdingOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesOrganism = defineLink({
  apiName: "governorOverseesOrganism",
  one: {
    object: objSafetyGovernor,
    metadata: {
      apiName: "overseenOrganisms",
      displayName: "overseenOrganisms",
      pluralDisplayName: "overseenOrganisms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "overseeingGovernor",
      displayName: "overseeingGovernor",
      pluralDisplayName: "overseeingGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPermitRequiresFiling = defineLink({
  apiName: "permitRequiresFiling",
  one: {
    object: objKyoninkaPermit,
    metadata: {
      apiName: "requiredFilings",
      displayName: "requiredFilings",
      pluralDisplayName: "requiredFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryFiling,
    metadata: {
      apiName: "relatedPermit",
      displayName: "relatedPermit",
      pluralDisplayName: "relatedPermit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcedureTargetsOrganism = defineLink({
  apiName: "procedureTargetsOrganism",
  one: {
    object: objDeploymentProcedure,
    metadata: {
      apiName: "targetedOrganisms",
      displayName: "targetedOrganisms",
      pluralDisplayName: "targetedOrganisms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "applicableProcedure",
      displayName: "applicableProcedure",
      pluralDisplayName: "applicableProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrganismPublishesRecord = defineLink({
  apiName: "organismPublishesRecord",
  one: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "publishedRecords",
      displayName: "publishedRecords",
      pluralDisplayName: "publishedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPublication,
    metadata: {
      apiName: "publishingOrganism",
      displayName: "publishingOrganism",
      pluralDisplayName: "publishingOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssuePermit = defineCreateObjectAction({
  objectType: objKyoninkaPermit,
  apiName: "issue-permit",
  displayName: "Issue Permit",
  description: "Issue a new cross-jurisdiction permit for the robotaxi organism, recording the issuing authority and validity period.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitCode: reqStr(),
    jurisdiction: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitStatutoryFiling = defineCreateObjectAction({
  objectType: objStatutoryFiling,
  apiName: "submit-statutory-filing",
  displayName: "Submit Statutory Filing",
  description: "Submit a regulatory filing against an existing permit, initiating the review process.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingType: reqStr(),
    submittedAt: reqTs(),
    reviewStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveDeploymentProcedure = defineCreateObjectAction({
  objectType: objDeploymentProcedure,
  apiName: "approve-deployment-procedure",
  displayName: "Approve Deployment Procedure",
  description: "Approve a deployment procedure for execution, verifying all required permits are active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureName: reqStr(),
    targetPhase: reqStr(),
    requiredPermits: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSafetyGovernor = defineCreateObjectAction({
  objectType: objSafetyGovernor,
  apiName: "activate-safety-governor",
  displayName: "Activate Safety Governor",
  description: "Activate or re-activate the SafetyGovernor to begin enforcing statutory conditions on the organism.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorName: reqStr(),
    enforcedRules: reqInt(),
    lastAuditAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishTransparencyRecord = defineCreateObjectAction({
  objectType: objSocialPublication,
  apiName: "publish-transparency-record",
  displayName: "Publish Transparency Record",
  description: "Publish a transparency record via the AT Protocol surface, linking it to the robotaxi organism.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationUri: reqStr(),
    publishedAt: reqTs(),
    contentHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
