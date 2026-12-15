import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveDeploymentProcedure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastExecutedAt: {
      displayName: 'LastExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    procedureName: {
      displayName: 'ProcedureName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiredPermits: {
      displayName: 'RequiredPermits';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    targetPhase: {
      displayName: 'TargetPhase';
      multiplicity: false;
      nullable: false;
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
   * Approve a deployment procedure for execution, verifying all required permits are active.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastExecutedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly procedureName: ActionParam.PrimitiveType<'string'>;

    readonly requiredPermits: ActionParam.PrimitiveType<'integer'>;

    readonly targetPhase: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a deployment procedure for execution, verifying all required permits are active.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveDeploymentProcedure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveDeploymentProcedure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a deployment procedure for execution, verifying all required permits are active.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastExecutedAt]
 * @param {ActionParam.PrimitiveType<"string">} procedureName
 * @param {ActionParam.PrimitiveType<"integer">} requiredPermits
 * @param {ActionParam.PrimitiveType<"string">} targetPhase
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveDeploymentProcedure extends ActionDefinition<approveDeploymentProcedure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveDeploymentProcedure';
    description: 'Approve a deployment procedure for execution, verifying all required permits are active.';
    displayName: 'Approve Deployment Procedure';
    modifiedEntities: {
      DeploymentProcedure: {
        created: true;
        modified: false;
      };
    };
    parameters: approveDeploymentProcedure.ParamsDefinition;
    rid: 'ri.action.approve-deployment-procedure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-deployment-procedure';

    signatures: approveDeploymentProcedure.Signatures;
  };
  apiName: 'approveDeploymentProcedure';
  type: 'action';
  unsanitizedApiName: 'approve-deployment-procedure';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveDeploymentProcedure: approveDeploymentProcedure = {
  apiName: 'approveDeploymentProcedure',
  type: 'action',
  unsanitizedApiName: 'approve-deployment-procedure',
  osdkMetadata: $osdkMetadata,
};
