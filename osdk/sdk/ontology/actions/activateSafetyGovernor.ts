import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateSafetyGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorLevel: {
      displayName: 'GovernorLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    interventionThreshold: {
      displayName: 'InterventionThreshold';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    lastAssessmentTimestamp: {
      displayName: 'LastAssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    monitoringEnabled: {
      displayName: 'MonitoringEnabled';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Activate real-time safety monitoring for a robotaxi organism with configured intervention thresholds.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorLevel: ActionParam.PrimitiveType<'string'>;

    readonly interventionThreshold: ActionParam.PrimitiveType<'double'>;

    readonly lastAssessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly monitoringEnabled: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Activate real-time safety monitoring for a robotaxi organism with configured intervention thresholds.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateSafetyGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateSafetyGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Activate real-time safety monitoring for a robotaxi organism with configured intervention thresholds.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorLevel
 * @param {ActionParam.PrimitiveType<"double">} interventionThreshold
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAssessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} monitoringEnabled
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateSafetyGovernor extends ActionDefinition<activateSafetyGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateSafetyGovernor';
    description: 'Activate real-time safety monitoring for a robotaxi organism with configured intervention thresholds.';
    displayName: 'Activate Safety Governor';
    modifiedEntities: {
      SafetyGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: activateSafetyGovernor.ParamsDefinition;
    rid: 'ri.action.activate-safety-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-safety-governor';

    signatures: activateSafetyGovernor.Signatures;
  };
  apiName: 'activateSafetyGovernor';
  type: 'action';
  unsanitizedApiName: 'activate-safety-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateSafetyGovernor: activateSafetyGovernor = {
  apiName: 'activateSafetyGovernor',
  type: 'action',
  unsanitizedApiName: 'activate-safety-governor',
  osdkMetadata: $osdkMetadata,
};
