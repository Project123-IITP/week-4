import Card from '../components/Card';
import Button from '../components/Button';
import SuccessMessage from '../components/SuccessMessage';
import { unescapeForInput } from '../utils/sanitize';

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-slate-100 py-2.5 last:border-b-0">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-sm font-medium text-ink-950">{value ? unescapeForInput(value) : '—'}</dd>
    </div>
  );
}

/**
 * SuccessPage
 * -----------------------------------------------------------------------
 * Rendered once isSubmitted is true. Shows a confirmation banner plus a
 * read-only summary of everything that was submitted, and a control to
 * start a brand new registration (clears the draft).
 * -----------------------------------------------------------------------
 */
export default function SuccessPage({ formData, file, onStartNew }) {
  const { boatInfo, registrationDetails, insurance } = formData;

  const formatSize = (bytes) => {
    if (!bytes) return '';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const referenceId = `BR-${Date.now().toString().slice(-8)}`;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <div
          aria-hidden="true"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-ink-950 text-2xl text-white"
        >
          ✓
        </div>
        <h1 className="text-2xl font-semibold text-ink-950">Registration Saved Successfully</h1>
        <p className="text-sm text-slate-500">
          Reference ID <span className="font-mono font-medium text-ink-900">{referenceId}</span>
        </p>
      </div>

      <SuccessMessage message="Your boat registration and insurance document have been recorded." />

      <Card title="Submitted Information">
        <dl>
          <SummaryRow label="Boat Name" value={boatInfo.boatName} />
          <SummaryRow label="Owner Name" value={boatInfo.ownerName} />
          <SummaryRow label="Boat Type" value={boatInfo.boatType} />
          <SummaryRow label="Registration Number" value={boatInfo.registrationNumber} />
          <SummaryRow label="Registration Date" value={registrationDetails.registrationDate} />
          <SummaryRow label="Expiry Date" value={registrationDetails.expiryDate} />
          <SummaryRow label="Port Name" value={registrationDetails.portName} />
          <SummaryRow
            label="Boat Length"
            value={registrationDetails.boatLength ? `${registrationDetails.boatLength} ft` : ''}
          />
          <SummaryRow
            label="Boat Weight"
            value={registrationDetails.boatWeight ? `${registrationDetails.boatWeight} lbs` : ''}
          />
          <SummaryRow label="Insurance Provider" value={insurance.insuranceProvider} />
          <SummaryRow label="Policy Number" value={insurance.policyNumber} />
          <SummaryRow
            label="Insurance Document"
            value={file ? `${file.name} (${formatSize(file.size)})` : ''}
          />
        </dl>
      </Card>

      <div className="flex justify-center">
        <Button onClick={onStartNew}>Start New Registration</Button>
      </div>
    </div>
  );
}
