import { resolveActivityVersion } from "@learning-platform/core";
import { useMemo, useState, type ReactNode } from "react";
import {
  ActivityStateStoreProvider,
  BlockDraftProtectionProvider,
  protectedActivityDraft,
  resolveActivityStateStore
} from "./activity-draft-protection";
import { Classification } from "./Classification";
import { DragDrop } from "./DragDrop";
import { OptionCards } from "./OptionCards";
import { PhraseCompletion } from "./PhraseCompletion";
import { Sequence } from "./Sequence";
import { Reflection, ShortResponse } from "./TextResponse";
import { createFailClosedMarkHandler, createMarkResponseHandler, type OnMarkResponse } from "./server-mark";
import { presentationShuffleSeed } from "./shuffle";
import {
  allowsRetry,
  isCatalogueReactType,
  isFormativeContent,
  normaliseActivityType,
  questionIdFor,
  shouldShuffle,
  type ActivityBlockDocument,
  type ActivityDocument,
  type ActivityResult
} from "./types";

export type RestoredActivityResult = {
  correct?: boolean | null;
  canRetry?: boolean;
  status?: "correct" | "incorrect" | "review" | "recorded" | "error";
};

export type ActivityBlockProps = {
  block: ActivityBlockDocument;
  shuffleSeed?: string;
  initialResponse?: unknown;
  initialChecked?: boolean;
  initialResult?: RestoredActivityResult;
  onMarkResponse?: (responses: unknown) => Promise<import("./server-mark").MarkResponseResult>;
  onResult?: (result: ActivityResult, block: ActivityBlockDocument) => void;
};

export type InteractiveActivityProps = {
  activity: ActivityDocument;
  initialResponses?: Record<string, unknown>;
  initialChecked?: Record<string, boolean>;
  initialResults?: Record<string, RestoredActivityResult>;
  renderFallback?: (block: ActivityBlockDocument) => ReactNode;
  platform?: unknown;
  markingMode?: "server" | "local";
  /** Optional non-secret salt (e.g. learner id) so different learners can get different orders. */
  shuffleSalt?: string;
  onMarkResponse?: OnMarkResponse;
  onResult?: (result: ActivityResult, block: ActivityBlockDocument) => void;
};

function sharedMechanics(block: ActivityBlockDocument, shuffleSeed: string) {
  const content = block.content || {};
  const presentation = normaliseActivityType(content.presentation);
  return {
    id: block.id,
    instructions: content.instructions,
    feedback: content.feedback,
    formative: isFormativeContent(content),
    retry: allowsRetry(content),
    shuffle: shouldShuffle(content, { presentation, options: content.options }),
    shuffleSeed,
    maxAttempts: content.maxAttempts
  };
}

function initialText(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

export function ActivityBlock({
  block,
  shuffleSeed,
  initialResponse,
  initialChecked,
  initialResult,
  onMarkResponse,
  onResult
}: ActivityBlockProps): ReactNode {
  const type = normaliseActivityType(block.type);
  const content = block.content || {};
  const presentation = normaliseActivityType(content.presentation);
  const mechanics = sharedMechanics(
    block,
    shuffleSeed || presentationShuffleSeed({ questionId: questionIdFor(block), blockId: block.id })
  );
  const emit = (result: ActivityResult) => onResult?.(result, block);
  const questionId = questionIdFor(block);
  const inner = (() => {

  if (
    type === "single-choice" ||
    type === "option-cards" ||
    presentation === "option-cards" ||
    presentation === "true-false" ||
    presentation === "picture-quiz"
  ) {
    return (
      <OptionCards
        {...mechanics}
        prompt={content.prompt || "Choose an option"}
        scenario={typeof content.scenario === "string" ? content.scenario : undefined}
        options={content.options || []}
        correctOptionId={content.correctOptionId}
        initialSelectedId={typeof initialResponse === "string" ? initialResponse : undefined}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "classification") {
    const initialAssignments = initialResponse && typeof initialResponse === "object" && !Array.isArray(initialResponse)
      ? initialResponse as Record<string, string>
      : undefined;
    return (
      <Classification
        {...mechanics}
        prompt={content.prompt || "Classify each item"}
        items={content.items || []}
        categories={content.categories || []}
        initialAssignments={initialAssignments}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "drag-drop") {
    return (
      <DragDrop
        {...mechanics}
        prompt={content.prompt || "Place each item"}
        items={content.items || []}
        targets={content.targets || []}
        correct={content.correct}
        initialPlacements={initialResponse && typeof initialResponse === "object" && !Array.isArray(initialResponse)
          ? initialResponse as Record<string, string>
          : undefined}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "fill-gap" || type === "phrase-completion") {
    return (
      <PhraseCompletion
        {...mechanics}
        prompt={content.prompt || "Complete the phrase"}
        gaps={content.gaps}
        options={content.options || []}
        correctOptionId={content.correctOptionId}
        initialPlacements={initialResponse && typeof initialResponse === "object" && !Array.isArray(initialResponse)
          ? initialResponse as Record<string, string>
          : undefined}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "ordering" || type === "sequence") {
    return (
      <Sequence
        {...mechanics}
        prompt={content.prompt || "Put the items in order"}
        items={content.items || []}
        correctOrder={content.correctOrder}
        initialOrder={Array.isArray(initialResponse) ? initialResponse as string[] : undefined}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "short-response") {
    return (
      <ShortResponse
        id={mechanics.id}
        prompt={content.prompt || "Write your response"}
        instructions={mechanics.instructions}
        guidance={content.guidance}
        placeholder={content.placeholder}
        minChars={content.minChars}
        minimumCharacters={content.minimumCharacters}
        feedback={mechanics.feedback}
        retry={mechanics.retry}
        maxAttempts={mechanics.maxAttempts}
        initialResponse={initialText(initialResponse)}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  if (type === "reflection") {
    return (
      <Reflection
        id={mechanics.id}
        prompt={content.prompt || "Write your reflection"}
        instructions={mechanics.instructions}
        guidance={content.guidance}
        placeholder={content.placeholder}
        minChars={content.minChars}
        minimumCharacters={content.minimumCharacters}
        feedback={mechanics.feedback}
        retry={mechanics.retry}
        maxAttempts={mechanics.maxAttempts}
        initialResponse={initialText(initialResponse)}
        initialChecked={initialChecked}
        initialCorrect={initialResult?.correct}
        initialCanRetry={initialResult?.canRetry}
        onMarkResponse={onMarkResponse}
        onResult={emit}
      />
    );
  }

  return (
    <p className="lp-card__meta" data-lp-block={type}>
      This {type || "unknown"} block is not part of the React activity catalogue yet.
    </p>
  );
  })();

  return (
    <BlockDraftProtectionProvider questionId={questionId}>
      {inner}
    </BlockDraftProtectionProvider>
  );
}

function resolveActivityMarkHandler(
  platform: unknown,
  activity: ActivityDocument,
  onMarkResponse?: OnMarkResponse,
  markingMode?: "server" | "local"
): OnMarkResponse | undefined {
  if (markingMode === "local") return onMarkResponse;
  const handler = onMarkResponse || createMarkResponseHandler(platform, activity);
  if (markingMode === "server" && !handler) return createFailClosedMarkHandler();
  return handler;
}

export function InteractiveActivity({
  activity,
  initialResponses = {},
  initialChecked = {},
  initialResults = {},
  renderFallback,
  platform,
  markingMode,
  shuffleSalt,
  onMarkResponse,
  onResult
}: InteractiveActivityProps): ReactNode {
  const [resetKey, setResetKey] = useState(0);
  const activityVersion = resolveActivityVersion(activity) || undefined;
  const markActivity = resolveActivityMarkHandler(platform, activity, onMarkResponse, markingMode);
  const store = useMemo(
    () => resolveActivityStateStore(platform, activity.id, activityVersion),
    [activity.id, activityVersion, platform]
  );
  const draft = protectedActivityDraft(store, initialResponses, initialChecked, initialResults);

  return (
    <ActivityStateStoreProvider store={store}>
    <article
      className="lp-activity panel"
      data-lp-activity={activity.id}
      data-lp-activity-version={activityVersion}
    >
      {activity.metadata?.title ? <h3>{activity.metadata.title}</h3> : null}
      {activity.metadata?.summary ? <p>{activity.metadata.summary}</p> : null}
      <div className="lp-activity-list" key={resetKey}>
        {(activity.blocks || []).map((block) => {
          if (isCatalogueReactType(block.type)) {
            const seed = presentationShuffleSeed({
              activityId: activity.id,
              activityVersion,
              questionId: questionIdFor(block),
              blockId: block.id,
              shuffleSalt
            });
            return (
              <ActivityBlock
                key={block.id}
                block={block}
                shuffleSeed={seed}
                initialResponse={draft.responses[questionIdFor(block)]}
                initialChecked={Boolean(draft.checked[questionIdFor(block)])}
                initialResult={(draft.results[questionIdFor(block)] || initialResults[questionIdFor(block)]) as RestoredActivityResult | undefined}
                onMarkResponse={markActivity
                  ? (responses) => markActivity({
                    activityId: activity.id,
                    activityVersion: activityVersion || "",
                    block,
                    responses
                  })
                  : undefined}
                onResult={onResult}
              />
            );
          }
          if (renderFallback) {
            return <div key={block.id}>{renderFallback(block)}</div>;
          }
          return (
            <p key={block.id} className="lp-card__meta" data-lp-block={normaliseActivityType(block.type)}>
              This {normaliseActivityType(block.type) || "unknown"} block is not part of the React activity catalogue yet.
            </p>
          );
        })}
      </div>
      <div className="lp-activity-actions">
        <button
          type="button"
          className="lp-button lp-button--secondary"
          data-lp-reset-activity={activity.id}
          onClick={() => setResetKey((value) => value + 1)}
        >
          Reset activity
        </button>
        <p className="lp-activity-status" data-lp-activity-status role="status" aria-live="polite"></p>
      </div>
    </article>
    </ActivityStateStoreProvider>
  );
}
