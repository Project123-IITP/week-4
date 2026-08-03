import { useCallback, useEffect, useState } from 'react';
import { INITIAL_FORM_DATA } from '../data/mockData';
import { useLocalStorage } from './useLocalStorage';
import { logEvent, ANALYTICS_EVENTS } from '../utils/analytics';

const DRAFT_KEY = 'boat-registration-draft';
const STEP_LOAD_DELAY_MS = 1500; // simulated slow network delay between steps

export const STEP_LABELS = ['Boat Information', 'Registration Details', 'Insurance', 'Review'];

/**
 * useMultiStepForm
 * -----------------------------------------------------------------------
 * Owns:
 *  - the current step index
 *  - the full form data object (never mutated directly, always replaced)
 *  - a simulated loading state whenever the user moves between steps
 *  - persistence of a draft to localStorage, with restore-on-refresh
 * -----------------------------------------------------------------------
 */
export function useMultiStepForm() {
  const [draft, setDraft, clearDraftStorage] = useLocalStorage(DRAFT_KEY, null);

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(draft?.formData ?? INITIAL_FORM_DATA);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasRestoredNotice, setHasRestoredNotice] = useState(Boolean(draft));

  // Persist a draft any time form data changes (debounced by React batching).
  useEffect(() => {
    // Do not persist an empty, untouched form - avoids polluting localStorage on first load.
    const isEmpty = JSON.stringify(formData) === JSON.stringify(INITIAL_FORM_DATA);
    if (isEmpty) return;

    setDraft({ formData, savedAt: new Date().toISOString() });
    logEvent(ANALYTICS_EVENTS.DRAFT_SAVED, { step: currentStep });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData]);

  /**
   * Merges a partial update into one section of the form (e.g. "boatInfo").
   * Never mutates state directly - always creates new objects.
   */
  const updateSection = useCallback((section, values) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...values,
      },
    }));
  }, []);

  /** Simulates a network call and resolves after STEP_LOAD_DELAY_MS */
  const simulateNetworkDelay = useCallback(() => {
    setIsLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsLoading(false);
        resolve();
      }, STEP_LOAD_DELAY_MS);
    });
  }, []);

  const goNext = useCallback(async () => {
    await simulateNetworkDelay();
    setCurrentStep((prev) => Math.min(prev + 1, STEP_LABELS.length - 1));
    logEvent(ANALYTICS_EVENTS.FORM_STEP_VIEWED, { step: currentStep + 1 });
  }, [simulateNetworkDelay, currentStep]);

  const goBack = useCallback(async () => {
    await simulateNetworkDelay();
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, [simulateNetworkDelay]);

  const goToStep = useCallback(
    async (stepIndex) => {
      await simulateNetworkDelay();
      setCurrentStep(stepIndex);
    },
    [simulateNetworkDelay]
  );

  const submitForm = useCallback(async () => {
    await simulateNetworkDelay();
    setIsSubmitted(true);
  }, [simulateNetworkDelay]);

  /** Clears the draft after explicit user confirmation (handled by caller UI) */
  const clearDraft = useCallback(() => {
    clearDraftStorage();
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(0);
    setIsSubmitted(false);
    logEvent(ANALYTICS_EVENTS.DRAFT_CLEARED);
  }, [clearDraftStorage]);

  const dismissRestoredNotice = useCallback(() => setHasRestoredNotice(false), []);

  return {
    currentStep,
    formData,
    isLoading,
    isSubmitted,
    hasRestoredNotice,
    updateSection,
    goNext,
    goBack,
    goToStep,
    submitForm,
    clearDraft,
    dismissRestoredNotice,
    stepLabels: STEP_LABELS,
  };
}
