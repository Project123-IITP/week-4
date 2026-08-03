import { useState } from 'react';
import Card from '../../components/Card';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { BOAT_TYPES } from '../../data/mockData';
import { sanitizeInput } from '../../utils/sanitize';
import { validateBoatInfo, isValid } from '../../utils/validation';

export default function Step1BoatInfo({ data, onChange, onNext }) {
  const [errors, setErrors] = useState({});

  const handleFieldChange = (field) => (event) => {
    // Sanitize before it ever touches state, per XSS protection requirement.
    const sanitizedValue = sanitizeInput(event.target.value);
    onChange({ [field]: sanitizedValue });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateBoatInfo(data);
    setErrors(validationErrors);
    if (isValid(validationErrors)) {
      onNext();
    }
  };

  return (
    <Card title="Boat Information" description="Tell us about the vessel you're registering.">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Input
            id="boatName"
            label="Boat Name"
            required
            value={data.boatName}
            onChange={handleFieldChange('boatName')}
            error={errors.boatName}
            placeholder="e.g. Sea Falcon"
            helperText="3-50 characters, letters, numbers and spaces."
          />
          <Input
            id="ownerName"
            label="Owner Name"
            required
            value={data.ownerName}
            onChange={handleFieldChange('ownerName')}
            error={errors.ownerName}
            placeholder="e.g. Narender Modi"
            helperText="Letters and spaces only."
          />
          <Input
            id="boatType"
            label="Boat Type"
            type="select"
            options={BOAT_TYPES}
            value={data.boatType}
            onChange={handleFieldChange('boatType')}
            error={errors.boatType}
          />
          <Input
            id="registrationNumber"
            label="Registration Number"
            required
            value={data.registrationNumber}
            onChange={handleFieldChange('registrationNumber')}
            error={errors.registrationNumber}
            placeholder="e.g. REG-2026-001"
            helperText="5-20 characters: uppercase letters, numbers, hyphens."
          />
        </div>

        <div className="mt-2 flex justify-end">
          <Button type="submit">Next: Registration Details</Button>
        </div>
      </form>
    </Card>
  );
}
