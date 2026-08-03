import Card from '../../components/Card';
import Button from '../../components/Button';
import ErrorMessage from '../../components/ErrorMessage';
import { unescapeForInput } from '../../utils/sanitize';

function ReviewRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-2.5 last:border-b-0">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-sm font-medium text-ink-950">{value ? unescapeForInput(value) : '—'}</dd>
    </div>
  );
}

export default function Step4Review({ formData, file, onEditStep, onBack, onSubmit, submitError }) {
  const { boatInfo, registrationDetails, insurance } = formData;

  const formatSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="flex flex-col gap-6">
      <Card
        title="Boat Information"
        description="Step 1"
        className="relative"
      >
        <button
          type="button"
          onClick={() => onEditStep(0)}
          className="absolute right-6 top-6 text-xs font-medium text-ink-800 underline hover:text-ink-950 sm:right-8 sm:top-8"
        >
          Edit
        </button>
        <dl>
          <ReviewRow label="Boat Name" value={boatInfo.boatName} />
          <ReviewRow label="Owner Name" value={boatInfo.ownerName} />
          <ReviewRow label="Boat Type" value={boatInfo.boatType} />
          <ReviewRow label="Registration Number" value={boatInfo.registrationNumber} />
        </dl>
      </Card>

      <Card title="Registration Details" description="Step 2" className="relative">
        <button
          type="button"
          onClick={() => onEditStep(1)}
          className="absolute right-6 top-6 text-xs font-medium text-ink-800 underline hover:text-ink-950 sm:right-8 sm:top-8"
        >
          Edit
        </button>
        <dl>
          <ReviewRow label="Registration Date" value={registrationDetails.registrationDate} />
          <ReviewRow label="Expiry Date" value={registrationDetails.expiryDate} />
          <ReviewRow label="Port Name" value={registrationDetails.portName} />
          <ReviewRow label="Boat Length" value={registrationDetails.boatLength ? `${registrationDetails.boatLength} ft` : ''} />
          <ReviewRow label="Boat Weight" value={registrationDetails.boatWeight ? `${registrationDetails.boatWeight} lbs` : ''} />
        </dl>
      </Card>

      <Card title="Insurance" description="Step 3" className="relative">
        <button
          type="button"
          onClick={() => onEditStep(2)}
          className="absolute right-6 top-6 text-xs font-medium text-ink-800 underline hover:text-ink-950 sm:right-8 sm:top-8"
        >
          Edit
        </button>
        <dl>
          <ReviewRow label="Insurance Provider" value={insurance.insuranceProvider} />
          <ReviewRow label="Policy Number" value={insurance.policyNumber} />
          <ReviewRow
            label="Insurance Document"
            value={file ? `${file.name} (${formatSize(file.size)})` : ''}
          />
        </dl>
      </Card>

      {submitError && <ErrorMessage message={submitError} />}

      <div className="flex justify-between">
        <Button type="button" variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button type="button" onClick={onSubmit}>
          Submit Registration
        </Button>
      </div>
    </div>
  );
}
