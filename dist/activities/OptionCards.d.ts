import { type ReactNode } from "react";
import { type OnMarkBlockResponse } from "./server-mark";
import type { ActivityFeedbackCopy, ActivityOption, ActivityResult } from "./types";
export type OptionCardsProps = {
    id?: string;
    title?: string;
    prompt: string;
    /** Evidence the learner must use. Rendered before the question, not inside an option. */
    scenario?: string;
    instructions?: string;
    options: ActivityOption[];
    correctOptionId?: string | null;
    feedback?: ActivityFeedbackCopy;
    formative?: boolean;
    retry?: boolean;
    shuffle?: boolean;
    shuffleSeed?: string;
    maxAttempts?: number;
    initialSelectedId?: string;
    initialChecked?: boolean;
    initialCorrect?: boolean | null;
    initialCanRetry?: boolean;
    onMarkResponse?: OnMarkBlockResponse;
    onResult?: (result: ActivityResult) => void;
};
export declare function OptionCards({ id, title, prompt, scenario, instructions, options, correctOptionId, feedback, formative, retry, shuffle, shuffleSeed, maxAttempts, initialSelectedId, initialChecked, initialCorrect, initialCanRetry, onMarkResponse, onResult }: OptionCardsProps): ReactNode;
