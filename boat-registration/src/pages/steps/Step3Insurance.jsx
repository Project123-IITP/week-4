import { useState } from 'react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import FileUpload from '../../components/FileUpload';
import { INSURANCE_PROVIDERS } from '../../data/mockData';
import { sanitizeInput } from '../../utils/sanitize';
import { validateInsurance, isValid } from '../../utils/validation';

export default function Step3Insurance({ data, onChange, onNext, onBack, fileUpload }) {
  const [errors, setErrors] = useState({});
  const { file, error: fileError, setError: setFileError } = fileUpload;

  const handleFieldChange = (field) => (event) => {
    const sanitizedValue = sanitizeInput(event.target.value);
    onChange({ [field]: sanitizedValue });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateInsurance(data, file);
    setErrors(validationErrors);

    if (!file && !validationErrors.document) {
      validationErrors.document = 'Please upload the insurance document.';
    }

    if (isValid(validationErrors) && !fileError) {
      onNext();
    } else if (!file) {
      setFileError((prev) => prev || 'Please upload the insurance document.');
    }
  };

  return (
    <Card title="Insurance" description="Add the insurance policy backing this vessel.">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="insuranceProvider"
            label="Insurance Provider"
            type="select"
            required
            options={INSURANCE_PROVIDERS}
            value={data.insuranceProvider}
            onChange={handleFieldChange('insuranceProvider')}
            error={errors.insuranceProvider}
          />
          <Input
            id="policyNumber"
            label="Policy Number"
            required
            value={data.policyNumber}
            onChange={handleFieldChange('policyNumber')}
            error={errors.policyNumber}
            placeholder="e.g. POL123456"
            helperText="6-20 uppercase letters/numbers."
          />
        </div>

        <FileUpload
          id="insuranceDocument"
          label="Insurance Document"
          required
          file={file}
          error={fileError || errors.document}
          isDragActive={fileUpload.isDragActive}
          onInputChange={fileUpload.handleInputChange}
          onDrop={fileUpload.handleDrop}
          onDragOver={fileUpload.handleDragOver}
          onDragLeave={fileUpload.handleDragLeave}
          onRemove={fileUpload.removeFile}
        />

        <div className="mt-2 flex justify-between">
          <Button type="button" variant="secondary" onClick={onBack}>
            Back
          </Button>
          <Button type="submit">Next: Review</Button>
        </div>
      </form>
    </Card>
  );
}
