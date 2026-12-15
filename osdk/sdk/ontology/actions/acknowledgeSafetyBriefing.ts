import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace acknowledgeSafetyBriefing {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    acknowledgedAt: {
      displayName: 'AcknowledgedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    briefingTopic: {
      displayName: 'BriefingTopic';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    hazardsIdentified: {
      displayName: 'HazardsIdentified';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ppeRequired: {
      displayName: 'PpeRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Record the practitioner's acknowledgment of a safety briefing, setting the acknowledged flag and timestamp.
   */
  export interface Params {
    readonly acknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly acknowledgedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly briefingTopic: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hazardsIdentified?: ActionParam.PrimitiveType<'string'> | null;

    readonly ppeRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the practitioner's acknowledgment of a safety briefing, setting the acknowledged flag and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: acknowledgeSafetyBriefing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<acknowledgeSafetyBriefing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the practitioner's acknowledgment of a safety briefing, setting the acknowledged flag and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acknowledged
 * @param {ActionParam.PrimitiveType<"timestamp">} acknowledgedAt
 * @param {ActionParam.PrimitiveType<"string">} briefingTopic
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [hazardsIdentified]
 * @param {ActionParam.PrimitiveType<"boolean">} [ppeRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface acknowledgeSafetyBriefing extends ActionDefinition<acknowledgeSafetyBriefing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'acknowledgeSafetyBriefing';
    description: "Record the practitioner's acknowledgment of a safety briefing, setting the acknowledged flag and timestamp.";
    displayName: 'Acknowledge Safety Briefing';
    modifiedEntities: {
      SafetyBriefing: {
        created: true;
        modified: false;
      };
    };
    parameters: acknowledgeSafetyBriefing.ParamsDefinition;
    rid: 'ri.action.acknowledge-safety-briefing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'acknowledge-safety-briefing';

    signatures: acknowledgeSafetyBriefing.Signatures;
  };
  apiName: 'acknowledgeSafetyBriefing';
  type: 'action';
  unsanitizedApiName: 'acknowledge-safety-briefing';
  osdkMetadata: typeof $osdkMetadata;
}

export const acknowledgeSafetyBriefing: acknowledgeSafetyBriefing = {
  apiName: 'acknowledgeSafetyBriefing',
  type: 'action',
  unsanitizedApiName: 'acknowledge-safety-briefing',
  osdkMetadata: $osdkMetadata,
};
