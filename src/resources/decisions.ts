// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';

/**
 * Answer typed choice, score, and probability questions using current web evidence, with shared citations for the request.
 */
export class Decisions extends APIResource {
  /**
   * Answer typed questions using current web evidence.
   *
   * @example
   * ```ts
   * const decisionResponse = await client.decisions.create({
   *   questions: {
   *     has_cli: {
   *       type: 'noul',
   *       instructions:
   *         'Does Clay offer an official command-line interface (CLI)?',
   *     },
   *   },
   *   state: {
   *     company: 'Clay',
   *     website: 'https://www.clay.com',
   *   },
   * });
   * ```
   */
  create(body: DecisionCreateParams, options?: RequestOptions): APIPromise<DecisionResponse> {
    return this._client.post('/v1/decisions', { body, ...options });
  }
}

/**
 * Advanced configuration for decision grounding.
 */
export interface AdvancedDecisionSettings {
  /**
   * Prefer sources published on or after this date (YYYY-MM-DD).
   */
  after_date?: string | null;

  /**
   * Whether citations include the excerpts used to ground the decision. When false,
   * every citation has an empty excerpts array.
   */
  include_excerpts?: boolean;

  /**
   * Supported ISO 3166-1 alpha-2 country code for geo-targeted search results.
   * Case-insensitive; normalized to lowercase. Invalid or unsupported codes return a
   * validation error.
   */
  location?: string | null;
}

export interface DecisionRequest {
  /**
   * 1 to 100 questions keyed by names containing only ASCII letters, numbers,
   * underscores, and hyphens. State plus the largest question may use at most 32,000
   * estimated input tokens. Each value is a predicate (`noul`), choice, or score
   * question.
   */
  questions: {
    [key: string]:
      | DecisionRequest.GroundedChoiceQuestion
      | DecisionRequest.GroundedScoreQuestion
      | DecisionRequest.GroundedNoulQuestion;
  };

  /**
   * Context shared by all questions. Accepts any JSON value. Together with the
   * largest question, this may use at most 32,000 estimated input tokens.
   */
  state: DecisionState | null;

  /**
   * Advanced configuration for decision grounding.
   */
  advanced_settings?: AdvancedDecisionSettings | null;

  /**
   * Decision execution mode.
   */
  mode?: 'fast';
}

export namespace DecisionRequest {
  export interface GroundedChoiceQuestion {
    /**
     * 2 to 255 options, mapping each option name to its description.
     */
    criteria: { [key: string]: string };

    /**
     * Question to answer by selecting one of the named options.
     */
    instructions: string;

    type: 'choice';
  }

  export interface GroundedScoreQuestion {
    /**
     * 2 to 10 level descriptions in order, indexed from zero.
     */
    criteria: Array<string>;

    /**
     * Question to evaluate against the ordered criteria.
     */
    instructions: string;

    type: 'score';
  }

  export interface GroundedNoulQuestion {
    /**
     * Condition whose probability of being true should be estimated.
     */
    instructions: string;

    type: 'noul';

    /**
     * Optional descriptions of what true and false mean for this question.
     */
    criteria?: GroundedNoulQuestion.Criteria | null;
  }

  export namespace GroundedNoulQuestion {
    /**
     * Optional descriptions of what true and false mean for this question.
     */
    export interface Criteria {
      /**
       * Meaning of a false outcome.
       */
      false: string;

      /**
       * Meaning of a true outcome.
       */
      true: string;
    }
  }
}

export interface DecisionResponse {
  /**
   * Answers keyed by the question names from the request. Any question can return a
   * refusal.
   */
  answers: {
    [key: string]:
      | DecisionResponse.GroundedChoiceAnswer
      | DecisionResponse.GroundedScoreAnswer
      | DecisionResponse.GroundedNoulAnswer
      | DecisionResponse.GroundedRefusalAnswer;
  };

  /**
   * Web sources included in the shared decision context. Applies to the whole
   * request, without a per-answer source mapping. Can be empty.
   */
  citations: Array<DecisionResponse.Citation>;

  /**
   * Decision ID: `decisions_` followed by a UUID without hyphens. Include this ID
   * when reporting an issue or giving feedback so we can find the request's logs and
   * trace.
   */
  decision_id: string;

  mode: 'fast';

  usage: DecisionResponse.Usage;
}

export namespace DecisionResponse {
  export interface GroundedChoiceAnswer {
    /**
     * Selected option name from the question criteria.
     */
    choice: string;

    /**
     * Estimated probability for each option, keyed by option name.
     */
    probabilities: { [key: string]: number };

    /**
     * Model-reported confidence, when available. This is distinct from the probability
     * assigned to the selected option.
     */
    confidence?: number | null;

    type?: 'choice';
  }

  export interface GroundedScoreAnswer {
    /**
     * Maps string indices to the level descriptions from the question criteria.
     */
    legend: { [key: string]: string };

    /**
     * Estimated probability for each level, keyed by its string index.
     */
    probabilities: { [key: string]: number };

    /**
     * Probability-weighted mean of the zero-based level indices. Can be fractional.
     */
    score: number;

    /**
     * Model-reported confidence, when available. This is distinct from any one level's
     * probability.
     */
    confidence?: number | null;

    type?: 'score';
  }

  export interface GroundedNoulAnswer {
    /**
     * Estimated probability that the condition is true, from 0 to 1.
     */
    noul: number;

    type?: 'noul';
  }

  export interface GroundedRefusalAnswer {
    /**
     * The downstream decision provider refused this question; no value or
     * probabilities are returned.
     */
    type?: 'refusal';
  }

  export interface Citation {
    /**
     * Passages used to ground the decision. Empty when
     * advanced_settings.include_excerpts is false.
     */
    excerpts: Array<string>;

    /**
     * Source page URL.
     */
    url: string;

    /**
     * Page title. Omitted when unavailable.
     */
    title?: string | null;
  }

  export interface Usage {
    input_tokens: number;

    /**
     * Always 0 for compatibility with the upstream contract.
     */
    output_tokens: 0;
  }
}

export type DecisionState =
  | { [key: string]: DecisionState | null }
  | Array<DecisionState | null>
  | string
  | number
  | boolean;

export interface DecisionCreateParams {
  /**
   * 1 to 100 questions keyed by names containing only ASCII letters, numbers,
   * underscores, and hyphens. State plus the largest question may use at most 32,000
   * estimated input tokens. Each value is a predicate (`noul`), choice, or score
   * question.
   */
  questions: {
    [key: string]:
      | DecisionCreateParams.GroundedChoiceQuestion
      | DecisionCreateParams.GroundedScoreQuestion
      | DecisionCreateParams.GroundedNoulQuestion;
  };

  /**
   * Context shared by all questions. Accepts any JSON value. Together with the
   * largest question, this may use at most 32,000 estimated input tokens.
   */
  state: DecisionState | null;

  /**
   * Advanced configuration for decision grounding.
   */
  advanced_settings?: AdvancedDecisionSettings | null;

  /**
   * Decision execution mode.
   */
  mode?: 'fast';
}

export namespace DecisionCreateParams {
  export interface GroundedChoiceQuestion {
    /**
     * 2 to 255 options, mapping each option name to its description.
     */
    criteria: { [key: string]: string };

    /**
     * Question to answer by selecting one of the named options.
     */
    instructions: string;

    type: 'choice';
  }

  export interface GroundedScoreQuestion {
    /**
     * 2 to 10 level descriptions in order, indexed from zero.
     */
    criteria: Array<string>;

    /**
     * Question to evaluate against the ordered criteria.
     */
    instructions: string;

    type: 'score';
  }

  export interface GroundedNoulQuestion {
    /**
     * Condition whose probability of being true should be estimated.
     */
    instructions: string;

    type: 'noul';

    /**
     * Optional descriptions of what true and false mean for this question.
     */
    criteria?: GroundedNoulQuestion.Criteria | null;
  }

  export namespace GroundedNoulQuestion {
    /**
     * Optional descriptions of what true and false mean for this question.
     */
    export interface Criteria {
      /**
       * Meaning of a false outcome.
       */
      false: string;

      /**
       * Meaning of a true outcome.
       */
      true: string;
    }
  }
}

export declare namespace Decisions {
  export {
    type AdvancedDecisionSettings as AdvancedDecisionSettings,
    type DecisionRequest as DecisionRequest,
    type DecisionResponse as DecisionResponse,
    type DecisionState as DecisionState,
    type DecisionCreateParams as DecisionCreateParams,
  };
}
