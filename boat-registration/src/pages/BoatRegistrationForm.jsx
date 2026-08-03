import { useState } from 'react';
import Stepper from '../components/Stepper';
import ProgressBar from '../components/ProgressBar';
import Loader from '../components/Loader';
import Button from '../components/Button';
import SuccessMessage from '../components/SuccessMessage';
import Step1BoatInfo from './steps/Step1BoatInfo';
import Step2RegistrationDetails from './steps/Step2RegistrationDetails';
import Step3Insurance from './steps/Step3Insurance';
import Step4Review from './steps/Step4Review';
import SuccessPage from './SuccessPage';
import { useMultiStepForm } from '../hooks/useMultiStepForm';
import { useFileUpload } from '../hooks/useFileUpload';
import { logSubmissionComplete } from '../utils/analytics';

/**
 * BoatRegistrationForm
 * -----------------------------------------------------------------------
 * Top-level page that wires together:
 *  - useMultiStepForm  -> step index, form data, draft persistence, loading
 *  - useFileUpload     -> insurance document state (kept here since it is
 *                         a File object and cannot be safely JSON-serialized
 *                         into localStorage like the rest of the draft)
 * -----------------------------------------------------------------------
 */
export default function BoatRegistrationForm() {
  const {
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
    stepLabels,
  } = useMultiStepForm();

  const fileUpload = useFileUpload();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async () => {
    try {
      await submitForm();
      logSubmissionComplete();
    } catch {
      setSubmitError('Something went wrong while submitting. Please try again.');
    }
  };

  const handleStartNew = () => {
    clearDraft();
    fileUpload.removeFile();
    setSubmitError('');
  };

  const handleClearDraftRequest = () => setShowClearConfirm(true);

  const handleConfirmClear = () => {
    clearDraft();
    fileUpload.removeFile();
    setShowClearConfirm(false);
  };

  if (isSubmitted) {
    return <SuccessPage formData={formData} file={fileUpload.file} onStartNew={handleStartNew} />;
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink-950 sm:text-3xl">
          Boat Registration &amp; Insurance Upload
        </h1>
        <p className="text-sm text-slate-500">
          Complete all four steps to register your vessel and file its insurance document.
        </p>
      </header>

      {hasRestoredNotice && (
        <div className="flex items-center justify-between gap-4">
          <SuccessMessage message="A saved draft was restored from your last session." />
          <button
            type="button"
            onClick={dismissRestoredNotice}
            aria-label="Dismiss draft restored notice"
            className="shrink-0 text-xs font-medium text-slate-500 underline hover:text-ink-900"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="flex flex-col gap-4">
        <ProgressBar current={currentStep} total={stepLabels.length} />
        <Stepper steps={stepLabels} currentStep={currentStep} />
      </div>

      {isLoading ? (
        <Loader label="Saving your progress…" />
      ) : (
        <>
          {currentStep === 0 && (
            <Step1BoatInfo
              data={formData.boatInfo}
              onChange={(values) => updateSection('boatInfo', values)}
              onNext={goNext}
            />
          )}

          {currentStep === 1 && (
            <Step2RegistrationDetails
              data={formData.registrationDetails}
              onChange={(values) => updateSection('registrationDetails', values)}
              onNext={goNext}
              onBack={goBack}
            />
          )}

          {currentStep === 2 && (
            <Step3Insurance
              data={formData.insurance}
              onChange={(values) => updateSection('insurance', values)}
              onNext={goNext}
              onBack={goBack}
              fileUpload={fileUpload}
            />
          )}

          {currentStep === 3 && (
            <Step4Review
              formData={formData}
              file={fileUpload.file}
              onEditStep={goToStep}
              onBack={goBack}
              onSubmit={handleSubmit}
              submitError={submitError}
            />
          )}
        </>
      )}

      <div className="flex justify-center border-t border-slate-200 pt-6">
        {!showClearConfirm ? (
          <button
            type="button"
            onClick={handleClearDraftRequest}
            className="text-xs font-medium text-slate-400 underline hover:text-danger"
          >
            Clear saved draft
          </button>
        ) : (
          <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5">
            <p className="text-xs text-ink-800">Clear your saved draft? This cannot be undone.</p>
            <Button variant="danger" onClick={handleConfirmClear}>
              Confirm
            </Button>
            <Button variant="ghost" onClick={() => setShowClearConfirm(false)}>
              Cancel
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
