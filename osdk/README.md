<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kyoninka — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kyoninka-v1`
- **Display Name**: Kyoninka Robotaxi Permit Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kyoninkaRobotaxiPermitToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kyoninkaRobotaxiPermitToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RobotaxiOrganism` (PK: `entityId`) — A driverless-taxi service entity that holds and manages the legal right to carry passengers on public roads.
- `KyoninkaPermit` (PK: `entityId`) — A statutory permit or licence authorizing a robotaxi organism to operate in a specific jurisdiction.
- `SafetyGovernor` (PK: `entityId`) — An automated governance entity that monitors and enforces safety conditions for robotaxi operations.
- `DeploymentProcedure` (PK: `entityId`) — A structured procedure defining the steps and conditions required to deploy a robotaxi organism in a jurisdiction.
- `StatutoryFiling` (PK: `entityId`) — A formal regulatory filing submitted to a government authority as part of the permit or deployment process.
- `SocialPublication` (PK: `entityId`) — A transparency record published via the AT Protocol to disclose operational status and compliance posture.
