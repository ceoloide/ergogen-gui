import { useState, useCallback, useMemo, useRef } from 'react';
import {
  getInjectionConflicts,
  mergeInjectionArraysWithResolution,
  ConflictResolutionStrategy,
  isValidInjection,
  generateUniqueInjectionName,
} from '../../shared/lib/injections';
import { trackEvent } from '../../shared/analytics/analytics';
import { logger } from '../../shared/platform/logger';

/**
 * Callbacks for context operations that the hook needs to perform.
 */
interface InjectionConflictResolutionCallbacks {
  /** Set the injection input */
  setInjectionInput: (injections: string[][]) => void;
  /** Set the config input */
  setConfigInput: (config: string) => void;
  /** Generate the configuration with the given config and injections */
  generateNow: (
    config: string,
    injections: string[][],
    options?: { pointsonly: boolean }
  ) => Promise<void>;
  /** Get the current injection input */
  getCurrentInjections: () => string[][];
  /** Optional callback when all injections are processed */
  onComplete?: (config: string, injections: string[][]) => void | Promise<void>;
  /** Optional callback when conflict resolution pauses to wait for user input */
  onConflictPause?: () => void;
  /** Optional callback to set an error message */
  setError?: (error: string) => void;
}

/**
 * Return type for the useInjectionConflictResolution hook.
 */
interface UseInjectionConflictResolutionReturn {
  /** Current conflict being resolved, or null if none */
  currentConflict: { name: string; type: string } | null;
  /** Process injections with conflict resolution */
  processInjectionsWithConflictResolution: (
    newInjections: string[][],
    config: string,
    resolution?: ConflictResolutionStrategy | null,
    currentInjections?: string[][]
  ) => Promise<void>;
  /** Handle conflict resolution from dialog */
  handleConflictResolution: (
    action: ConflictResolutionStrategy,
    applyToAllConflicts: boolean
  ) => Promise<void>;
  /** Handle cancellation of conflict resolution */
  handleConflictCancel: () => void;
  /** Silently dismiss any pending conflict queue (e.g., when superseded by a newer selection) */
  clearConflicts: () => void;
}

const warnInvalidInjection = (injection: unknown) =>
  logger.warn(
    '[mergeInjectionArraysWithResolution] Skipping invalid injection format:',
    injection
  );

/**
 * Custom hook for managing injection conflict resolution.
 *
 * This hook provides a reusable way to process injections with conflict resolution
 * dialogs, managing all the state and logic needed for the conflict resolution flow.
 *
 * @param callbacks - Callbacks for context operations
 * @returns Conflict resolution state and handlers
 */
export const useInjectionConflictResolution = (
  callbacks: InjectionConflictResolutionCallbacks
): UseInjectionConflictResolutionReturn => {
  // Queue of conflicts to be resolved
  const [conflictQueue, setConflictQueue] = useState<
    {
      injection: [type: string, name: string, content: string];
      conflict: { conflictingName: string };
    }[]
  >([]);

  // State for the current conflict being resolved (derived from queue)
  const currentConflict = conflictQueue[0] ?? null;

  const [pendingInjections, setPendingInjections] = useState<string[][] | null>(
    null
  );
  const [pendingConfig, setPendingConfig] = useState<string | null>(null);
  const [pendingInjectionsAtConflict, setPendingInjectionsAtConflict] =
    useState<string[][] | null>(null);
  const isFinalizingRef = useRef(false);

  /**
   * Processes injections with conflict resolution, showing dialog when conflicts are found.
   */
  const processInjectionsWithConflictResolution = useCallback(
    async (
      newInjections: string[][],
      config: string,
      resolution: ConflictResolutionStrategy | null = null,
      currentInjections?: string[][]
    ): Promise<void> => {
      const injectionsToUse =
        currentInjections || callbacks.getCurrentInjections();

      if (newInjections.length === 0) {
        // No injections to process, just load the config
        callbacks.setInjectionInput(injectionsToUse);
        callbacks.setConfigInput(config);
        await callbacks.generateNow(config, injectionsToUse, {
          pointsonly: false,
        });
        await callbacks.onComplete?.(config, injectionsToUse);
        return;
      }

      // Filter out invalid injections
      const validInjections = newInjections.filter((inj) => {
        if (!isValidInjection(inj)) {
          logger.warn(
            '[useInjectionConflictResolution] Skipping invalid injection format:',
            inj
          );
          return false;
        }
        return true;
      });

      if (validInjections.length === 0) {
        // All were invalid, proceed with what we have
        callbacks.setInjectionInput(injectionsToUse);
        callbacks.setConfigInput(config);
        await callbacks.generateNow(config, injectionsToUse, {
          pointsonly: false,
        });
        await callbacks.onComplete?.(config, injectionsToUse);
        return;
      }

      // Check for conflicts
      const conflicts = getInjectionConflicts(validInjections, injectionsToUse);

      if (conflicts.length > 0 && !resolution) {
        // Show dialog for the first conflict and queue the rest
        const formattedConflicts = conflicts.flatMap(
          ({ injection, conflict }) =>
            isValidInjection(injection) && conflict.hasConflict
              ? [{ injection, conflict }]
              : []
        );

        trackEvent('conflict_encountered', {
          conflict_count: conflicts.length,
        });

        setConflictQueue(formattedConflicts);
        setPendingInjections(validInjections);
        setPendingConfig(config);
        setPendingInjectionsAtConflict(injectionsToUse);
        callbacks.onConflictPause?.();
        return;
      }

      // Determine resolution to use
      const resolutionToUse = resolution || 'skip';

      // Merge all injections with the resolution strategy
      const mergedInjections = mergeInjectionArraysWithResolution(
        validInjections,
        injectionsToUse,
        resolutionToUse,
        warnInvalidInjection
      );

      // All injections processed, update context and load the config
      callbacks.setInjectionInput(mergedInjections);
      callbacks.setConfigInput(config);
      await callbacks.generateNow(config, mergedInjections, {
        pointsonly: false,
      });
      await callbacks.onComplete?.(config, mergedInjections);
    },
    [callbacks]
  );

  /**
   * Handles conflict resolution from the dialog.
   */
  const handleConflictResolution = useCallback(
    async (
      action: ConflictResolutionStrategy,
      applyToAllConflicts: boolean
    ): Promise<void> => {
      const currentConflictItem = conflictQueue[0];
      if (
        isFinalizingRef.current ||
        !pendingInjections ||
        pendingConfig === null ||
        !currentConflictItem
      )
        return;

      if (applyToAllConflicts) {
        isFinalizingRef.current = true;
        const configToLoad = pendingConfig;
        const baseInjections =
          pendingInjectionsAtConflict || callbacks.getCurrentInjections();
        const incomingInjections = pendingInjections;
        const remainingCount = conflictQueue.length;

        // Clear conflict state synchronously before awaiting async work so
        // double-clicks cannot trigger a second merge or generation.
        setConflictQueue([]);
        setPendingInjections(null);
        setPendingConfig(null);
        setPendingInjectionsAtConflict(null);

        trackEvent('conflict_resolved', {
          strategy: action,
          apply_to_all: true,
          remaining_count: remainingCount,
        });

        try {
          const mergedInjections = mergeInjectionArraysWithResolution(
            incomingInjections,
            baseInjections,
            action,
            warnInvalidInjection
          );

          // Update context and load the config
          callbacks.setInjectionInput(mergedInjections);
          callbacks.setConfigInput(configToLoad);
          await callbacks.generateNow(configToLoad, mergedInjections, {
            pointsonly: false,
          });
          await callbacks.onComplete?.(configToLoad, mergedInjections);
        } finally {
          isFinalizingRef.current = false;
        }
      } else {
        trackEvent('conflict_resolved', {
          strategy: action,
          apply_to_all: false,
          remaining_count: conflictQueue.length,
        });
        // Apply action to ONLY the current conflict
        const [type, name] = currentConflictItem.injection;
        const currentNewInjection = currentConflictItem.injection;

        // Remove the current conflict from queue
        const nextQueue = conflictQueue.slice(1);
        setConflictQueue(nextQueue);

        // Calculate updated state locally
        let updatedBase = [
          ...(pendingInjectionsAtConflict || callbacks.getCurrentInjections()),
        ];
        let updatedNew = [...(pendingInjections || [])];

        if (action === 'overwrite') {
          // Remove the conflicting item from the base (existing injections)
          updatedBase = updatedBase.filter(
            (inj) => !(inj[0] === type && inj[1] === name)
          );
          // The new one remains in updatedNew and will be added during merge
        } else if (action === 'skip') {
          // Remove the new injection from updatedNew
          updatedNew = updatedNew.filter(
            (inj) =>
              !(
                inj[0] === type &&
                inj[1] === name &&
                inj[2] === currentNewInjection[2]
              )
          );
        } else if (action === 'keep-both') {
          // Generate a unique name for the new injection to avoid conflict
          const uniqueName = generateUniqueInjectionName(
            type,
            name,
            updatedBase
          );

          // Create a new injection with the unique name
          const renamedInjection = [type, uniqueName, currentNewInjection[2]];

          // Add the renamed injection to the base (effectively accepting it)
          updatedBase = [...updatedBase, renamedInjection];

          // Remove the original injection from updatedNew so it's not processed again
          updatedNew = updatedNew.filter(
            (inj) =>
              !(
                inj[0] === type &&
                inj[1] === name &&
                inj[2] === currentNewInjection[2]
              )
          );
        }

        // If queue is empty after this, we are done!
        if (nextQueue.length === 0) {
          isFinalizingRef.current = true;
          const configToLoad = pendingConfig;
          setPendingInjections(null);
          setPendingConfig(null);
          setPendingInjectionsAtConflict(null);

          try {
            // Final merge of whatever is left
            const mergedInjections = mergeInjectionArraysWithResolution(
              updatedNew,
              updatedBase,
              'skip', // Should be safe as conflicts are resolved
              warnInvalidInjection
            );

            callbacks.setInjectionInput(mergedInjections);
            callbacks.setConfigInput(configToLoad);
            await callbacks.generateNow(configToLoad, mergedInjections, {
              pointsonly: false,
            });
            await callbacks.onComplete?.(configToLoad, mergedInjections);
          } finally {
            isFinalizingRef.current = false;
          }
        } else {
          // Update state for remaining conflicts
          setPendingInjectionsAtConflict(updatedBase);
          setPendingInjections(updatedNew);
        }
      }
    },
    [
      pendingInjections,
      pendingConfig,
      pendingInjectionsAtConflict,
      conflictQueue,
      callbacks,
    ]
  );

  /**
   * Silently clears any pending conflict state without tracking cancellation or setting an error.
   */
  const clearConflicts = useCallback(() => {
    setConflictQueue([]);
    setPendingInjections(null);
    setPendingConfig(null);
    setPendingInjectionsAtConflict(null);
  }, []);

  /**
   * Handles cancellation of conflict resolution.
   */
  const handleConflictCancel = useCallback(() => {
    trackEvent('conflict_cancelled', { remaining_count: conflictQueue.length });
    clearConflicts();
    callbacks.setError?.('Loading cancelled by user');
  }, [callbacks, clearConflicts, conflictQueue.length]);

  const currentConflictSummary = useMemo(
    () =>
      currentConflict
        ? {
            name: currentConflict.injection[1],
            type: currentConflict.injection[0],
          }
        : null,
    [currentConflict]
  );

  return {
    currentConflict: currentConflictSummary,
    processInjectionsWithConflictResolution,
    handleConflictResolution,
    handleConflictCancel,
    clearConflicts,
  };
};
