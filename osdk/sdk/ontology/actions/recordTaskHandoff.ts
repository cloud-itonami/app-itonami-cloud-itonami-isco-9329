import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTaskHandoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedPortion: {
      displayName: 'CompletedPortion';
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
    handoffReason: {
      displayName: 'HandoffReason';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    notes: {
      displayName: 'Notes';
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
   * Log a task handoff event with reason, notes, and completion percentage for shift or scope transitions.
   */
  export interface Params {
    readonly completedPortion?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffReason: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly notes: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log a task handoff event with reason, notes, and completion percentage for shift or scope transitions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTaskHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTaskHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log a task handoff event with reason, notes, and completion percentage for shift or scope transitions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [completedPortion]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoffReason
 * @param {ActionParam.PrimitiveType<"timestamp">} handoffTimestamp
 * @param {ActionParam.PrimitiveType<"string">} notes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTaskHandoff extends ActionDefinition<recordTaskHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTaskHandoff';
    description: 'Log a task handoff event with reason, notes, and completion percentage for shift or scope transitions.';
    displayName: 'Record Task Handoff';
    modifiedEntities: {
      TaskHandoff: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTaskHandoff.ParamsDefinition;
    rid: 'ri.action.record-task-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-task-handoff';

    signatures: recordTaskHandoff.Signatures;
  };
  apiName: 'recordTaskHandoff';
  type: 'action';
  unsanitizedApiName: 'record-task-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTaskHandoff: recordTaskHandoff = {
  apiName: 'recordTaskHandoff',
  type: 'action',
  unsanitizedApiName: 'record-task-handoff',
  osdkMetadata: $osdkMetadata,
};
