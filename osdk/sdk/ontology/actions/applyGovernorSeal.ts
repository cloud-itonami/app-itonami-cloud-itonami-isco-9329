import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace applyGovernorSeal {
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
    integrityHash: {
      displayName: 'IntegrityHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    recordsSealed: {
      displayName: 'RecordsSealed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sealTimestamp: {
      displayName: 'SealTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    sealVersion: {
      displayName: 'SealVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    tamperDetected: {
      displayName: 'TamperDetected';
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
   * Seal a set of practice records under the independent governor, computing an integrity hash and recording the seal.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly integrityHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly recordsSealed: ActionParam.PrimitiveType<'integer'>;

    readonly sealTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly sealVersion: ActionParam.PrimitiveType<'string'>;

    readonly tamperDetected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Seal a set of practice records under the independent governor, computing an integrity hash and recording the seal.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: applyGovernorSeal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<applyGovernorSeal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Seal a set of practice records under the independent governor, computing an integrity hash and recording the seal.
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
 * @param {ActionParam.PrimitiveType<"string">} [integrityHash]
 * @param {ActionParam.PrimitiveType<"integer">} recordsSealed
 * @param {ActionParam.PrimitiveType<"timestamp">} sealTimestamp
 * @param {ActionParam.PrimitiveType<"string">} sealVersion
 * @param {ActionParam.PrimitiveType<"boolean">} [tamperDetected]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface applyGovernorSeal extends ActionDefinition<applyGovernorSeal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'applyGovernorSeal';
    description: 'Seal a set of practice records under the independent governor, computing an integrity hash and recording the seal.';
    displayName: 'Apply Governor Seal';
    modifiedEntities: {
      GovernorSeal: {
        created: true;
        modified: false;
      };
    };
    parameters: applyGovernorSeal.ParamsDefinition;
    rid: 'ri.action.apply-governor-seal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'apply-governor-seal';

    signatures: applyGovernorSeal.Signatures;
  };
  apiName: 'applyGovernorSeal';
  type: 'action';
  unsanitizedApiName: 'apply-governor-seal';
  osdkMetadata: typeof $osdkMetadata;
}

export const applyGovernorSeal: applyGovernorSeal = {
  apiName: 'applyGovernorSeal',
  type: 'action',
  unsanitizedApiName: 'apply-governor-seal',
  osdkMetadata: $osdkMetadata,
};
