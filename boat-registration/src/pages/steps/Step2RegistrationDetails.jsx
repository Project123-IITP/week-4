import { useState } from 'react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { PORT_NAMES } from '../../data/mockData';
import { sanitizeInput } from '../../utils/sanitize';
import { validateRegistrationDetails, isValid } from '../../utils/validation';

export default function Step2RegistrationDetails({ data, onChange, onNext, onBack }) {
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field) => (event) => {
    const sanitizedValue = sanitizeInput(event.target.value);
    onChange({ [field]: sanitizedValue });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateRegistrationDetails(data);
    setErrors(validationErrors);
    if (isValid(validationErrors)) {
      onNext();
    }
  };

  return (
    <Card title="Registration Details" description="Provide the official registration and port details.">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="registrationDate"
            label="Registration Date"
            type="date"
            value={data.registrationDate}
            onChange={handleFieldChange('registrationDate')}
            error={errors.registrationDate}
          />
          <Input
            id="expiryDate"
            label="Expiry Date"
            type="date"
            value={data.expiryDate}
            onChange={handleFieldChange('expiryDate')}
            error={errors.expiryDate}
          />
          <Input
            id="portName"
            label="Port Name"
            type="select"
            options={PORT_NAMES}
            value={data.portName}
            onChange={handleFieldChange('portName')}
            error={errors.portName}
          />
          <Input
            id="boatLength"
            label="Boat Length (ft)"
            type="number"
            min="0"
            step="0.1"
            value={data.boatLength}
            onChange={handleFieldChange('boatLength')}
            error={errors.boatLength}
            placeholder="e.g. 24"
          />
          <Input
            id="boatWeight"
            label="Boat Weight (lbs)"
            type="number"
            min="0"
            step="1"
            value={data.boatWeight}
            onChange={handleFieldChange('boatWeight')}
            error={errors.boatWeight}
            placeholder="e.g. 3200"
          />
        </div>

        <div className="mt-2 flex justify-between">
          <Button type="button" variant="secondary" onClick={onBack}>
            Back
          </Button>
          <Button type="submit">Next: Insurance</Button>
        </div>
      </form>
    </Card>
  );
}
