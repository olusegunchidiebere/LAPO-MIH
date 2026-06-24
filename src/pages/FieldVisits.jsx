import { useMemo, useState } from 'react';
import { AlertCircle, CalendarDays, CheckCircle2, ClipboardCheck, Filter, ImagePlus, Plus, Save, ShieldCheck, Trash2 } from 'lucide-react';
import DataTable from '../components/DataTable.jsx';
import PageHeader from '../components/PageHeader.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import { fieldVisits } from '../data/mockData.js';

const emptyOpportunity = {
  category: '',
  customerCount: '',
  estimatedValue: '',
  description: '',
  priorityLevel: 'Medium',
};

const emptyLoanApplication = {
  applicationType: '',
  bvn: '',
  organizationOfficeAddress: '',
  validIdDocument: '',
  idDocumentNumber: '',
  surname: '',
  otherNames: '',
  dateJoinedLapo: '',
  gradeNo: '',
  employmentDate: '',
  retirementDate: '',
  homeAddress: '',
  phoneNo: '',
  alternatePhoneNo: '',
  dateOfBirth: '',
  sex: '',
  maritalStatus: '',
  numberOfChildren: '',
  meansOfIdentification: '',
  identificationNumber: '',
  idIssuedDate: '',
  idExpiryDate: '',
  nextOfKinName: '',
  nextOfKinRelationship: '',
  nextOfKinPhoneNo: '',
  nextOfKinAddress: '',
  amountRequested: '',
  amountRequestedWords: '',
  amountApproved: '',
  amountApprovedWords: '',
  monthlyInstallment: '',
  loanTenor: '',
  interestRate: '3.12',
  disbursementDate: '',
  monthlyNetPay: '',
  repaymentMode: '',
  txAlertFee: '',
  upfrontInsuranceCharges: '',
  accountNumber: '',
  bankName: '',
  accountName: '',
  purposeOfLoan: '',
  clientSignatureDate: '',
  mcoRelationshipOfficerName: '',
  mcoRelationshipOfficerSignatureDate: '',
  teamLeadName: '',
  teamLeadSignatureDate: '',
  rmBmName: '',
  rmBmSignatureDate: '',
  certificationRole: '',
  operationsHeadAuthorizationName: '',
  operationsHeadAuthorizationSignatureDate: '',
  formImages: [],
};

const emptyVisit = {
  locationName: '',
  communityName: '',
  gpsCoordinates: '',
  visitDate: '',
  officerName: '',
  branch: '',
  businessesContacted: '',
  potentialCustomers: '',
  estimatedMarketValue: '',
  notes: '',
  opportunities: [{ ...emptyOpportunity }],
  loanApplication: { ...emptyLoanApplication },
};

const loanCategories = ['SME Loan', 'Market Women Loan', 'Agric Loan', 'Asset Finance', 'School Fees Loan', 'Personal Loan'];
const priorityLevels = ['High', 'Medium', 'Low'];
const applicationTypes = ['New Loan', 'Top-up Loan', 'Renewal'];
const maritalStatuses = ['Single', 'Married', 'Widowed', 'Divorced'];
const identificationTypes = ['Passport Photograph', 'National ID', "Driver's License", 'Work ID Card'];
const repaymentModes = ['Payroll Deduction', 'Transfer', 'Cash Deposit', 'Direct Debit'];
const certificationRoles = ['RM and BM', 'BA/CAD Checker', 'CI'];

function FormSection({ title, description, children }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-4">
        <h3 className="text-base font-bold text-ink">{title}</h3>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {children}
    </section>
  );
}

function FieldInput({ label, name, value, error, type = 'text', placeholder, onChange }) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <input
        className={`form-input ${error ? 'border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-100' : ''}`}
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function FieldSelect({ label, name, value, error, onChange, children }) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <select
        className={`form-input ${error ? 'border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-100' : ''}`}
        name={name}
        value={value}
        onChange={onChange}
      >
        {children}
      </select>
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function FieldTextarea({ label, name, value, error, placeholder, onChange }) {
  return (
    <label className="block">
      <span className="form-label">{label}</span>
      <textarea
        className={`form-input min-h-24 resize-y ${error ? 'border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-100' : ''}`}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </label>
  );
}

function CheckboxCards({ label, name, value, options, error, onChange }) {
  return (
    <div>
      <span className="form-label">{label}</span>
      <div className="grid gap-2 sm:grid-cols-3">
        {options.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition ${
              value === option ? 'border-lapo-green bg-lapo-mint text-lapo-emerald' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <input className="h-4 w-4 accent-lapo-green" type="radio" name={name} value={option} checked={value === option} onChange={onChange} />
            {option}
          </label>
        ))}
      </div>
      {error && <span className="mt-1 block text-xs font-semibold text-red-600">{error}</span>}
    </div>
  );
}

function validateVisit(values) {
  const errors = {};
  const required = [
    'locationName',
    'communityName',
    'gpsCoordinates',
    'visitDate',
    'officerName',
    'branch',
    'businessesContacted',
    'potentialCustomers',
    'estimatedMarketValue',
  ];

  required.forEach((field) => {
    if (!String(values[field]).trim()) {
      errors[field] = 'Required';
    }
  });

  ['businessesContacted', 'potentialCustomers', 'estimatedMarketValue'].forEach((field) => {
    if (values[field] && Number(values[field]) <= 0) {
      errors[field] = 'Enter a value above 0';
    }
  });

  const gpsPattern = /^-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?$/;
  if (values.gpsCoordinates && !gpsPattern.test(values.gpsCoordinates)) {
    errors.gpsCoordinates = 'Use latitude, longitude';
  }

  errors.opportunities = values.opportunities.map((opportunity) => {
    const opportunityErrors = {};
    if (!opportunity.category) opportunityErrors.category = 'Required';
    if (!opportunity.customerCount) opportunityErrors.customerCount = 'Required';
    if (opportunity.customerCount && Number(opportunity.customerCount) <= 0) opportunityErrors.customerCount = 'Enter a value above 0';
    if (!opportunity.estimatedValue) opportunityErrors.estimatedValue = 'Required';
    if (opportunity.estimatedValue && Number(opportunity.estimatedValue) <= 0) opportunityErrors.estimatedValue = 'Enter a value above 0';
    if (!opportunity.description.trim()) opportunityErrors.description = 'Required';
    return opportunityErrors;
  });

  if (!values.opportunities.length) {
    errors.opportunitiesMessage = 'Add at least one opportunity';
  }

  const loanApplicationErrors = {};
  [
    'applicationType',
    'bvn',
    'surname',
    'otherNames',
    'dateJoinedLapo',
    'phoneNo',
    'dateOfBirth',
    'amountRequested',
    'monthlyNetPay',
    'accountNumber',
    'bankName',
    'accountName',
    'purposeOfLoan',
    'clientSignatureDate',
    'mcoRelationshipOfficerName',
    'teamLeadName',
    'certificationRole',
    'operationsHeadAuthorizationName',
  ].forEach((field) => {
    if (!String(values.loanApplication[field]).trim()) {
      loanApplicationErrors[field] = 'Required';
    }
  });

  if (values.loanApplication.bvn && !/^\d{11}$/.test(values.loanApplication.bvn)) {
    loanApplicationErrors.bvn = 'BVN must be 11 digits';
  }

  if (values.loanApplication.accountNumber && !/^\d{10}$/.test(values.loanApplication.accountNumber)) {
    loanApplicationErrors.accountNumber = 'Account number must be 10 digits';
  }

  ['amountRequested', 'amountApproved', 'monthlyInstallment', 'monthlyNetPay', 'txAlertFee', 'upfrontInsuranceCharges'].forEach((field) => {
    if (values.loanApplication[field] && Number(values.loanApplication[field]) < 0) {
      loanApplicationErrors[field] = 'Enter a valid amount';
    }
  });

  errors.loanApplication = loanApplicationErrors;

  return errors;
}

function hasErrors(errors) {
  return Object.entries(errors).some(([key, value]) => {
    if (key === 'opportunities') {
      return value.some((item) => Object.keys(item).length > 0);
    }
    if (key === 'loanApplication') {
      return Object.keys(value).length > 0;
    }
    return Boolean(value);
  });
}

export default function FieldVisits() {
  const [visit, setVisit] = useState(emptyVisit);
  const [errors, setErrors] = useState({});
  const [savedMessage, setSavedMessage] = useState('');

  const opportunitySummary = useMemo(() => {
    return visit.opportunities.reduce(
      (totals, item) => ({
        customers: totals.customers + Number(item.customerCount || 0),
        value: totals.value + Number(item.estimatedValue || 0),
      }),
      { customers: 0, value: 0 },
    );
  }, [visit.opportunities]);

  const handleVisitChange = (event) => {
    const { name, value } = event.target;
    setVisit((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setSavedMessage('');
  };

  const handleOpportunityChange = (index, event) => {
    const { name, value } = event.target;
    setVisit((current) => ({
      ...current,
      opportunities: current.opportunities.map((opportunity, opportunityIndex) =>
        opportunityIndex === index ? { ...opportunity, [name]: value } : opportunity,
      ),
    }));
    setErrors((current) => ({
      ...current,
      opportunities: current.opportunities?.map((item, opportunityIndex) =>
        opportunityIndex === index ? { ...item, [name]: undefined } : item,
      ),
    }));
    setSavedMessage('');
  };

  const handleLoanApplicationChange = (event) => {
    const { name, value } = event.target;
    setVisit((current) => ({
      ...current,
      loanApplication: { ...current.loanApplication, [name]: value },
    }));
    setErrors((current) => ({
      ...current,
      loanApplication: { ...current.loanApplication, [name]: undefined },
    }));
    setSavedMessage('');
  };

  const addOpportunity = () => {
    setVisit((current) => ({ ...current, opportunities: [...current.opportunities, { ...emptyOpportunity }] }));
    setSavedMessage('');
  };

  const removeOpportunity = (index) => {
    setVisit((current) => ({
      ...current,
      opportunities: current.opportunities.filter((_, opportunityIndex) => opportunityIndex !== index),
    }));
    setErrors((current) => ({
      ...current,
      opportunities: current.opportunities?.filter((_, opportunityIndex) => opportunityIndex !== index),
    }));
    setSavedMessage('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateVisit(visit);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setSavedMessage('');
      return;
    }

    setSavedMessage('Visit captured successfully and ready for manager review.');
    setVisit(emptyVisit);
    setErrors({});
  };

  const loanErrors = errors.loanApplication || {};

  return (
    <>
      <PageHeader
        eyebrow="Loan officer intelligence"
        title="Field visit capture"
        description="Record community intelligence, field demand signals, and multiple loan opportunities from each officer visit."
        actions={
          <>
            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700">
              <Filter size={16} /> Filter
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-lapo-green px-4 py-2.5 text-sm font-bold text-white">
              <Plus size={16} /> New Visit
            </button>
          </>
        }
      />

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        {['Pending manager review', 'Validated communities', 'Draft submissions'].map((label, index) => (
          <div key={label} className="panel p-5">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-lapo-mint text-lapo-emerald">
                <CalendarDays size={19} />
              </div>
              <div>
                <p className="text-sm text-slate-500">{label}</p>
                <p className="text-2xl font-bold text-ink">{[14, 62, 8][index]}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <form className="panel mb-6 overflow-hidden" onSubmit={handleSubmit} noValidate>
        <div className="border-b border-slate-200 bg-white px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="section-title">Visit details and verification</h2>
              <p className="mt-1 text-sm text-slate-500">Complete the visit record and verify the loan application details supplied by the officer.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2">
                <p className="text-xs font-semibold uppercase text-slate-500">Opportunity customers</p>
                <p className="text-lg font-bold text-ink">{opportunitySummary.customers.toLocaleString()}</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2">
                <p className="text-xs font-semibold uppercase text-slate-500">Opportunity value</p>
                <p className="text-lg font-bold text-ink">NGN {opportunitySummary.value.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-lapo-green/20 bg-lapo-mint/70 p-4 sm:p-5">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white text-lapo-emerald">
                  <ShieldCheck size={21} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-ink">Officer information verification</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">
                    Capture the application details from the paper form during field visits, then compare them with the officer's submitted record before approval.
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-lapo-green/20 bg-white px-3 py-2 text-sm font-bold text-lapo-emerald">
                <ClipboardCheck size={17} />
                Fraud control check
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 p-5 sm:p-6">
          {savedMessage && (
            <div className="flex items-center gap-2 rounded-lg border border-lapo-green/20 bg-lapo-mint px-4 py-3 text-sm font-semibold text-lapo-emerald">
              <CheckCircle2 size={18} />
              {savedMessage}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            <FieldInput label="Location Name" name="locationName" value={visit.locationName} error={errors.locationName} placeholder="Ariaria Market Zone 4" onChange={handleVisitChange} />
            <FieldInput label="Community Name" name="communityName" value={visit.communityName} error={errors.communityName} placeholder="Ariaria Extension" onChange={handleVisitChange} />
            <FieldInput label="GPS Coordinates" name="gpsCoordinates" value={visit.gpsCoordinates} error={errors.gpsCoordinates} placeholder="5.115, 7.366" onChange={handleVisitChange} />
            <FieldInput label="Visit Date" name="visitDate" value={visit.visitDate} error={errors.visitDate} type="date" onChange={handleVisitChange} />
            <FieldInput label="Officer Name" name="officerName" value={visit.officerName} error={errors.officerName} placeholder="Amina Bello" onChange={handleVisitChange} />
            <FieldInput label="Branch" name="branch" value={visit.branch} error={errors.branch} placeholder="Aba" onChange={handleVisitChange} />
            <FieldInput label="Businesses Contacted" name="businessesContacted" value={visit.businessesContacted} error={errors.businessesContacted} type="number" placeholder="48" onChange={handleVisitChange} />
            <FieldInput label="Potential Customers" name="potentialCustomers" value={visit.potentialCustomers} error={errors.potentialCustomers} type="number" placeholder="320" onChange={handleVisitChange} />
            <FieldInput label="Estimated Market Value" name="estimatedMarketValue" value={visit.estimatedMarketValue} error={errors.estimatedMarketValue} type="number" placeholder="68000000" onChange={handleVisitChange} />
          </div>

          <label className="block">
            <span className="form-label">Notes</span>
            <textarea
              className="form-input min-h-28 resize-y"
              name="notes"
              value={visit.notes}
              placeholder="Summarize market activity, risks, cooperative groups, and follow-up needs."
              onChange={handleVisitChange}
            />
          </label>

          <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-bold text-ink">Opportunities</h3>
                <p className="mt-1 text-sm text-slate-500">Add every distinct product opportunity discovered during this visit.</p>
              </div>
              <button type="button" className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-700" onClick={addOpportunity}>
                <Plus size={16} />
                Add Opportunity
              </button>
            </div>

            {errors.opportunitiesMessage && (
              <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
                <AlertCircle size={17} />
                {errors.opportunitiesMessage}
              </div>
            )}

            <div className="space-y-4">
              {visit.opportunities.map((opportunity, index) => {
                const opportunityErrors = errors.opportunities?.[index] || {};

                return (
                  <div key={index} className="rounded-lg border border-slate-200 bg-white p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-ink">Opportunity {index + 1}</p>
                        <p className="text-xs text-slate-500">Customer demand and product fit</p>
                      </div>
                      <button
                        type="button"
                        className="grid h-9 w-9 place-items-center rounded-lg border border-red-100 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                        onClick={() => removeOpportunity(index)}
                        disabled={visit.opportunities.length === 1}
                        aria-label={`Remove opportunity ${index + 1}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                      <FieldSelect label="Category" name="category" value={opportunity.category} error={opportunityErrors.category} onChange={(event) => handleOpportunityChange(index, event)}>
                        <option value="">Select category</option>
                        {loanCategories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </FieldSelect>
                      <FieldInput label="Customer Count" name="customerCount" value={opportunity.customerCount} error={opportunityErrors.customerCount} type="number" placeholder="85" onChange={(event) => handleOpportunityChange(index, event)} />
                      <FieldInput label="Estimated Value" name="estimatedValue" value={opportunity.estimatedValue} error={opportunityErrors.estimatedValue} type="number" placeholder="18000000" onChange={(event) => handleOpportunityChange(index, event)} />
                      <FieldSelect label="Priority Level" name="priorityLevel" value={opportunity.priorityLevel} onChange={(event) => handleOpportunityChange(index, event)}>
                        {priorityLevels.map((level) => (
                          <option key={level} value={level}>
                            {level}
                          </option>
                        ))}
                      </FieldSelect>
                    </div>

                    <label className="mt-4 block">
                      <span className="form-label">Description</span>
                      <textarea
                        className={`form-input min-h-24 resize-y ${opportunityErrors.description ? 'border-red-300 bg-red-50/60 focus:border-red-500 focus:ring-red-100' : ''}`}
                        name="description"
                        value={opportunity.description}
                        placeholder="Describe customer segment, financing need, repayment pattern, and recommended next action."
                        onChange={(event) => handleOpportunityChange(index, event)}
                      />
                      {opportunityErrors.description && <span className="mt-1 block text-xs font-semibold text-red-600">{opportunityErrors.description}</span>}
                    </label>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 rounded-lg border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
            <div>
              <h3 className="text-base font-bold text-ink">Loan application and agreement verification</h3>
              <p className="mt-1 text-sm text-slate-500">Fields reproduced from the LAPO loan application form for independent field validation.</p>
            </div>

            <FormSection title="Application type and office details">
              <div className="grid gap-4">
                <CheckboxCards label="Application Type" name="applicationType" value={visit.loanApplication.applicationType} options={applicationTypes} error={loanErrors.applicationType} onChange={handleLoanApplicationChange} />
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  <FieldInput label="BVN" name="bvn" value={visit.loanApplication.bvn} error={loanErrors.bvn} placeholder="11-digit BVN" onChange={handleLoanApplicationChange} />
                  <FieldInput label="Organization / Office Address" name="organizationOfficeAddress" value={visit.loanApplication.organizationOfficeAddress} error={loanErrors.organizationOfficeAddress} placeholder="Office address" onChange={handleLoanApplicationChange} />
                  <FieldInput label="Valid ID Document" name="validIdDocument" value={visit.loanApplication.validIdDocument} error={loanErrors.validIdDocument} placeholder="National ID, Passport, Work ID" onChange={handleLoanApplicationChange} />
                  <FieldInput label="ID Document Number" name="idDocumentNumber" value={visit.loanApplication.idDocumentNumber} error={loanErrors.idDocumentNumber} placeholder="Document number" onChange={handleLoanApplicationChange} />
                </div>
              </div>
            </FormSection>

            <FormSection title="Personal and employment information">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <FieldInput label="Surname" name="surname" value={visit.loanApplication.surname} error={loanErrors.surname} placeholder="Applicant surname" onChange={handleLoanApplicationChange} />
                <FieldInput label="Other Names" name="otherNames" value={visit.loanApplication.otherNames} error={loanErrors.otherNames} placeholder="Applicant other names" onChange={handleLoanApplicationChange} />
                <FieldInput label="Date Joined LAPO" name="dateJoinedLapo" value={visit.loanApplication.dateJoinedLapo} error={loanErrors.dateJoinedLapo} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Grade No" name="gradeNo" value={visit.loanApplication.gradeNo} error={loanErrors.gradeNo} placeholder="Grade number" onChange={handleLoanApplicationChange} />
                <FieldInput label="Employment Date" name="employmentDate" value={visit.loanApplication.employmentDate} error={loanErrors.employmentDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Retirement Date" name="retirementDate" value={visit.loanApplication.retirementDate} error={loanErrors.retirementDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Date of Birth" name="dateOfBirth" value={visit.loanApplication.dateOfBirth} error={loanErrors.dateOfBirth} type="date" onChange={handleLoanApplicationChange} />
                <FieldSelect label="Sex" name="sex" value={visit.loanApplication.sex} error={loanErrors.sex} onChange={handleLoanApplicationChange}>
                  <option value="">Select sex</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </FieldSelect>
                <FieldSelect label="Marital Status" name="maritalStatus" value={visit.loanApplication.maritalStatus} error={loanErrors.maritalStatus} onChange={handleLoanApplicationChange}>
                  <option value="">Select status</option>
                  {maritalStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </FieldSelect>
                <FieldInput label="Number of Children" name="numberOfChildren" value={visit.loanApplication.numberOfChildren} error={loanErrors.numberOfChildren} type="number" placeholder="0" onChange={handleLoanApplicationChange} />
                <FieldInput label="Phone No" name="phoneNo" value={visit.loanApplication.phoneNo} error={loanErrors.phoneNo} placeholder="080..." onChange={handleLoanApplicationChange} />
                <FieldInput label="Alternate Phone No" name="alternatePhoneNo" value={visit.loanApplication.alternatePhoneNo} error={loanErrors.alternatePhoneNo} placeholder="080..." onChange={handleLoanApplicationChange} />
              </div>
              <div className="mt-4">
                <FieldTextarea label="Home Address" name="homeAddress" value={visit.loanApplication.homeAddress} error={loanErrors.homeAddress} placeholder="Residential address confirmed during visit" onChange={handleLoanApplicationChange} />
              </div>
            </FormSection>

            <FormSection title="Identification and next of kin">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <FieldSelect label="Means of Identification" name="meansOfIdentification" value={visit.loanApplication.meansOfIdentification} error={loanErrors.meansOfIdentification} onChange={handleLoanApplicationChange}>
                  <option value="">Select means</option>
                  {identificationTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </FieldSelect>
                <FieldInput label="Identification Number" name="identificationNumber" value={visit.loanApplication.identificationNumber} error={loanErrors.identificationNumber} placeholder="ID number" onChange={handleLoanApplicationChange} />
                <FieldInput label="ID Issued Date" name="idIssuedDate" value={visit.loanApplication.idIssuedDate} error={loanErrors.idIssuedDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="ID Expiry Date" name="idExpiryDate" value={visit.loanApplication.idExpiryDate} error={loanErrors.idExpiryDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Next of Kin Name" name="nextOfKinName" value={visit.loanApplication.nextOfKinName} error={loanErrors.nextOfKinName} placeholder="Full name" onChange={handleLoanApplicationChange} />
                <FieldInput label="Next of Kin Relationship" name="nextOfKinRelationship" value={visit.loanApplication.nextOfKinRelationship} error={loanErrors.nextOfKinRelationship} placeholder="Relationship" onChange={handleLoanApplicationChange} />
                <FieldInput label="Next of Kin Phone No" name="nextOfKinPhoneNo" value={visit.loanApplication.nextOfKinPhoneNo} error={loanErrors.nextOfKinPhoneNo} placeholder="080..." onChange={handleLoanApplicationChange} />
              </div>
              <div className="mt-4">
                <FieldTextarea label="Next of Kin Address" name="nextOfKinAddress" value={visit.loanApplication.nextOfKinAddress} error={loanErrors.nextOfKinAddress} placeholder="Address of next of kin" onChange={handleLoanApplicationChange} />
              </div>
            </FormSection>

            <FormSection title="Loan details and repayment">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <FieldInput label="Amount Requested" name="amountRequested" value={visit.loanApplication.amountRequested} error={loanErrors.amountRequested} type="number" placeholder="500000" onChange={handleLoanApplicationChange} />
                <FieldInput label="Amount Requested in Words" name="amountRequestedWords" value={visit.loanApplication.amountRequestedWords} error={loanErrors.amountRequestedWords} placeholder="Five hundred thousand naira" onChange={handleLoanApplicationChange} />
                <FieldInput label="Amount Approved" name="amountApproved" value={visit.loanApplication.amountApproved} error={loanErrors.amountApproved} type="number" placeholder="450000" onChange={handleLoanApplicationChange} />
                <FieldInput label="Amount Approved in Words" name="amountApprovedWords" value={visit.loanApplication.amountApprovedWords} error={loanErrors.amountApprovedWords} placeholder="Four hundred and fifty thousand naira" onChange={handleLoanApplicationChange} />
                <FieldInput label="Monthly Installment" name="monthlyInstallment" value={visit.loanApplication.monthlyInstallment} error={loanErrors.monthlyInstallment} type="number" placeholder="50000" onChange={handleLoanApplicationChange} />
                <FieldInput label="Loan Tenor" name="loanTenor" value={visit.loanApplication.loanTenor} error={loanErrors.loanTenor} placeholder="12 months" onChange={handleLoanApplicationChange} />
                <FieldInput label="Interest Rate (%)" name="interestRate" value={visit.loanApplication.interestRate} error={loanErrors.interestRate} type="number" placeholder="3.12" onChange={handleLoanApplicationChange} />
                <FieldInput label="Disbursement Date" name="disbursementDate" value={visit.loanApplication.disbursementDate} error={loanErrors.disbursementDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Monthly Net Pay" name="monthlyNetPay" value={visit.loanApplication.monthlyNetPay} error={loanErrors.monthlyNetPay} type="number" placeholder="180000" onChange={handleLoanApplicationChange} />
                <FieldSelect label="Repayment Mode" name="repaymentMode" value={visit.loanApplication.repaymentMode} error={loanErrors.repaymentMode} onChange={handleLoanApplicationChange}>
                  <option value="">Select mode</option>
                  {repaymentModes.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </FieldSelect>
                <FieldInput label="TX Alert Fee" name="txAlertFee" value={visit.loanApplication.txAlertFee} error={loanErrors.txAlertFee} type="number" placeholder="0" onChange={handleLoanApplicationChange} />
                <FieldInput label="Upfront Insurance Charges (1.5%)" name="upfrontInsuranceCharges" value={visit.loanApplication.upfrontInsuranceCharges} error={loanErrors.upfrontInsuranceCharges} type="number" placeholder="7500" onChange={handleLoanApplicationChange} />
              </div>
            </FormSection>

            <FormSection title="Bank account and loan purpose">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <FieldInput label="Account Number" name="accountNumber" value={visit.loanApplication.accountNumber} error={loanErrors.accountNumber} placeholder="10-digit account number" onChange={handleLoanApplicationChange} />
                <FieldInput label="Bank Name" name="bankName" value={visit.loanApplication.bankName} error={loanErrors.bankName} placeholder="Bank name" onChange={handleLoanApplicationChange} />
                <FieldInput label="Account Name" name="accountName" value={visit.loanApplication.accountName} error={loanErrors.accountName} placeholder="Account name" onChange={handleLoanApplicationChange} />
              </div>
              <div className="mt-4">
                <FieldTextarea label="Purpose of Loan" name="purposeOfLoan" value={visit.loanApplication.purposeOfLoan} error={loanErrors.purposeOfLoan} placeholder="Purpose stated by applicant and confirmed by field verifier" onChange={handleLoanApplicationChange} />
              </div>
            </FormSection>

            <FormSection title="Signatures, certification, and authorization">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                <FieldInput label="Client Signature Date" name="clientSignatureDate" value={visit.loanApplication.clientSignatureDate} error={loanErrors.clientSignatureDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="MCO / Relationship Officer Name" name="mcoRelationshipOfficerName" value={visit.loanApplication.mcoRelationshipOfficerName} error={loanErrors.mcoRelationshipOfficerName} placeholder="Officer name" onChange={handleLoanApplicationChange} />
                <FieldInput label="MCO / Relationship Officer Signature Date" name="mcoRelationshipOfficerSignatureDate" value={visit.loanApplication.mcoRelationshipOfficerSignatureDate} error={loanErrors.mcoRelationshipOfficerSignatureDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="Team Lead Name" name="teamLeadName" value={visit.loanApplication.teamLeadName} error={loanErrors.teamLeadName} placeholder="Team lead name" onChange={handleLoanApplicationChange} />
                <FieldInput label="Team Lead Signature Date" name="teamLeadSignatureDate" value={visit.loanApplication.teamLeadSignatureDate} error={loanErrors.teamLeadSignatureDate} type="date" onChange={handleLoanApplicationChange} />
                <FieldInput label="RM / BM Name" name="rmBmName" value={visit.loanApplication.rmBmName} error={loanErrors.rmBmName} placeholder="RM or BM name" onChange={handleLoanApplicationChange} />
                <FieldInput label="RM / BM Signature Date" name="rmBmSignatureDate" value={visit.loanApplication.rmBmSignatureDate} error={loanErrors.rmBmSignatureDate} type="date" onChange={handleLoanApplicationChange} />
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <CheckboxCards label="Certified By" name="certificationRole" value={visit.loanApplication.certificationRole} options={certificationRoles} error={loanErrors.certificationRole} onChange={handleLoanApplicationChange} />
                <div className="grid gap-4">
                  <FieldInput label="Operations Head Authorization Name" name="operationsHeadAuthorizationName" value={visit.loanApplication.operationsHeadAuthorizationName} error={loanErrors.operationsHeadAuthorizationName} placeholder="Operations head name" onChange={handleLoanApplicationChange} />
                  <FieldInput label="Operations Head Authorization Signature Date" name="operationsHeadAuthorizationSignatureDate" value={visit.loanApplication.operationsHeadAuthorizationSignatureDate} error={loanErrors.operationsHeadAuthorizationSignatureDate} type="date" onChange={handleLoanApplicationChange} />
                </div>
              </div>
            </FormSection>

            <FormSection title="Supporting form image">
              <label className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center transition hover:border-lapo-green hover:bg-lapo-mint/50">
                <ImagePlus className="text-lapo-emerald" size={28} />
                <span>
                  <span className="block text-sm font-bold text-ink">Attach photo of signed paper form</span>
                  <span className="mt-1 block text-xs text-slate-500">Use this to compare field evidence with the officer's digital record.</span>
                </span>
                <input className="sr-only" type="file" accept="image/*,.pdf" multiple />
              </label>
            </FormSection>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-end">
            <button type="button" className="rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50" onClick={() => { setVisit(emptyVisit); setErrors({}); setSavedMessage(''); }}>
              Clear Form
            </button>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-lg bg-lapo-green px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-lapo-green/20 transition hover:bg-lapo-emerald">
              <Save size={17} />
              Submit Visit
            </button>
          </div>
        </div>
      </form>

      <DataTable
        rows={fieldVisits}
        columns={[
          { key: 'id', label: 'Visit ID' },
          { key: 'officer', label: 'Officer' },
          { key: 'community', label: 'Community' },
          { key: 'branch', label: 'Branch' },
          { key: 'date', label: 'Date' },
          { key: 'households', label: 'Households', render: (row) => row.households.toLocaleString() },
          { key: 'demand', label: 'Demand' },
          { key: 'score', label: 'Score', render: (row) => <span className="font-bold text-lapo-green">{row.score}</span> },
          { key: 'status', label: 'Status', render: (row) => <StatusBadge>{row.status}</StatusBadge> },
        ]}
      />
    </>
  );
}
