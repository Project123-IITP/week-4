/**
 * mockData.js
 * Static reference data used to power select inputs. No backend involved.
 */

export const BOAT_TYPES = [
  'Sailboat',
  'Motorboat',
  'Yacht',
  'Fishing Vessel',
  'Pontoon',
  'Kayak / Canoe',
  'Jet Ski',
  'Houseboat',
  'Cargo Vessel',
  'Other',
];

export const INSURANCE_PROVIDERS = [
  'Anchor Marine Insurance',
  'Harborline Underwriters',
  'BlueWater Assurance Co.',
  'Coastal Guard Insurance',
  'Tideway Mutual',
  'Other',
];

export const PORT_NAMES = [
  'Port of Long Beach',
  'Port of Miami',
  'Port of Seattle',
  'Port of Baltimore',
  'Port of Houston',
  'Other',
];

/** Empty initial form shape - single source of truth for the whole wizard */
export const INITIAL_FORM_DATA = {
  boatInfo: {
    boatName: '',
    ownerName: '',
    boatType: '',
    registrationNumber: '',
  },
  registrationDetails: {
    registrationDate: '',
    expiryDate: '',
    portName: '',
    boatLength: '',
    boatWeight: '',
  },
  insurance: {
    insuranceProvider: '',
    policyNumber: '',
  },
};
