import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRobotaxiOrganism = defineObject({
  apiName: "RobotaxiOrganism",
  displayName: "Robotaxi Organism",
  pluralDisplayName: "Robotaxi Organisms",
  description: "A driverless-taxi service entity that holds and manages the legal right to carry passengers on public roads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    operatingRegion: str(),
    fleetCapacity: int(),
    activationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKyoninkaPermit = defineObject({
  apiName: "KyoninkaPermit",
  displayName: "Kyoninka Permit",
  pluralDisplayName: "Kyoninka Permits",
  description: "A statutory permit or licence authorizing a robotaxi organism to operate in a specific jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuingAuthority: str(),
    validFrom: ts(),
    validUntil: ts(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyGovernor = defineObject({
  apiName: "SafetyGovernor",
  displayName: "Safety Governor",
  pluralDisplayName: "Safety Governors",
  description: "An automated governance entity that monitors and enforces safety conditions for robotaxi operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorLevel: str(),
    monitoringEnabled: bool(),
    interventionThreshold: dbl(),
    lastAssessmentTimestamp: ts(),
    complianceScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeploymentProcedure = defineObject({
  apiName: "DeploymentProcedure",
  displayName: "Deployment Procedure",
  pluralDisplayName: "Deployment Procedures",
  description: "A structured procedure defining the steps and conditions required to deploy a robotaxi organism in a jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    procedureVersion: str(),
    requiredPermits: int(),
    estimatedDurationHours: int(),
    approvalRequired: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryFiling = defineObject({
  apiName: "StatutoryFiling",
  displayName: "Statutory Filing",
  pluralDisplayName: "Statutory Filings",
  description: "A formal regulatory filing submitted to a government authority as part of the permit or deployment process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filingType: str(),
    submissionTimestamp: ts(),
    reviewStatus: str(),
    documentCount: int(),
    filingDigest: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPublication = defineObject({
  apiName: "SocialPublication",
  displayName: "Social Publication",
  pluralDisplayName: "Social Publications",
  description: "A transparency record published via the AT Protocol to disclose operational status and compliance posture.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    publicationUri: str(),
    transparencyLevel: str(),
    publishedTimestamp: ts(),
    verified: bool(),
    audienceScope: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHoldsPermit = defineLink({
  apiName: "holdsPermit",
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

export const linkMonitorsOrganism = defineLink({
  apiName: "monitorsOrganism",
  one: {
    object: objSafetyGovernor,
    metadata: {
      apiName: "monitoredOrganisms",
      displayName: "monitoredOrganisms",
      pluralDisplayName: "monitoredOrganisms",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "monitoringGovernor",
      displayName: "monitoringGovernor",
      pluralDisplayName: "monitoringGovernor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRequiresProcedure = defineLink({
  apiName: "requiresProcedure",
  one: {
    object: objKyoninkaPermit,
    metadata: {
      apiName: "requiredProcedures",
      displayName: "requiredProcedures",
      pluralDisplayName: "requiredProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeploymentProcedure,
    metadata: {
      apiName: "requiringPermit",
      displayName: "requiringPermit",
      pluralDisplayName: "requiringPermit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportsFiling = defineLink({
  apiName: "supportsFiling",
  one: {
    object: objDeploymentProcedure,
    metadata: {
      apiName: "supportingFilings",
      displayName: "supportingFilings",
      pluralDisplayName: "supportingFilings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatutoryFiling,
    metadata: {
      apiName: "supportedProcedure",
      displayName: "supportedProcedure",
      pluralDisplayName: "supportedProcedure",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDisclosesViaPublication = defineLink({
  apiName: "disclosesViaPublication",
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
      apiName: "disclosingOrganism",
      displayName: "disclosingOrganism",
      pluralDisplayName: "disclosingOrganism",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kyoninkaRobotaxiPermitToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kyoninkaRobotaxiPermitGovernedRecords",
      displayName: "kyoninkaRobotaxiPermitGovernedRecords",
      pluralDisplayName: "kyoninkaRobotaxiPermitGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kyoninkaRobotaxiPermitToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kyoninkaRobotaxiPermitDomainItems",
      displayName: "kyoninkaRobotaxiPermitDomainItems",
      pluralDisplayName: "kyoninkaRobotaxiPermitDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRobotaxiOrganism,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIssuePermit = defineCreateObjectAction({
  objectType: objKyoninkaPermit,
  apiName: "issue-permit",
  displayName: "Issue Permit",
  description: "Issue a new statutory permit for a robotaxi organism, validating all prerequisite filings and safety conditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitNumber: reqStr(),
    issuingAuthority: reqStr(),
    validFrom: reqTs(),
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
  description: "Approve a deployment procedure for execution, transitioning it from VALIDATE_ONLY to VALIDATE_AND_EXECUTE mode.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    procedureVersion: reqStr(),
    requiredPermits: reqInt(),
    estimatedDurationHours: reqInt(),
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
  description: "Submit a regulatory filing to the appropriate government authority with supporting documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filingType: reqStr(),
    submissionTimestamp: reqTs(),
    reviewStatus: reqStr(),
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
  description: "Publish a transparency record via the AT Protocol to disclose operational and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    publicationUri: reqStr(),
    transparencyLevel: reqStr(),
    publishedTimestamp: reqTs(),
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
  description: "Activate real-time safety monitoring for a robotaxi organism with configured intervention thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorLevel: reqStr(),
    monitoringEnabled: reqBool(),
    interventionThreshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
