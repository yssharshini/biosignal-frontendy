export const DEMO_SIGNALS = [
  {
    id: 'sig-1',
    drug: 'Metformin',
    target: 'AMPK / mTOR',
    disease: 'Diabetes → Cancer',
    category: 'Oncology',
    sourceType: 'bioRxiv / medRxiv',
    nctId: 'NCT04741945',
    confidence: '96%',
    score: 0.96,
    mechanism: 'Inhibition of mTOR pathway through AMPK activation, suppressing tumor proliferation alongside metabolic regulation.',
    narrative: 'Extracted research pairing diabetes management pathways with oncology prevention metrics.',
    marketOpportunity: '$4.2B addressable oncology market segment.',
    trialTimeline: 'Phase 2/3 active evaluation (NCT04741945).',
    evidence: [
      { title: 'PMC12471648: Metformin Oncology Study', source: 'PMC', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12471648/' },
      { title: 'NCT04741945: Clinical Trial Registry', source: 'ClinicalTrials.gov', url: 'https://clinicaltrials.gov/study/NCT04741945' }
    ]
  },
  {
    id: 'sig-2',
    drug: 'Aspirin',
    target: 'COX-1 / COX-2',
    disease: 'Analgesic / Cardio → Colorectal Cancer Prevention',
    category: 'Oncology',
    sourceType: 'ClinicalTrials.gov',
    nctId: 'NCT02607072',
    confidence: '94%',
    score: 0.94,
    mechanism: 'Irreversible inhibition of cyclooxygenase enzymes, reducing prostaglandin-mediated inflammatory pathways.',
    narrative: 'Cardio-protective and analgesic profiles showing strong secondary prevention signals for colorectal cancer.',
    marketOpportunity: '$1.8B preventive oncology market.',
    trialTimeline: 'Phase 3 trial evaluation active.',
    evidence: [
      { title: 'PMC8451095: Aspirin Colorectal Prevention', source: 'PMC', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8451095/' },
      { title: 'NCT02607072: Clinical Trial Registry', source: 'ClinicalTrials.gov', url: 'https://clinicaltrials.gov/study/NCT02607072' }
    ]
  },
  {
    id: 'sig-3',
    drug: 'Thalidomide',
    target: 'Cereblon (CRBN)',
    disease: 'Sedative → Multiple Myeloma',
    category: 'Oncology',
    sourceType: 'Conference Abstracts',
    nctId: 'NCT01234567',
    confidence: '91%',
    score: 0.91,
    mechanism: 'Binds to cereblon, recruiting specific transcription factors for ubiquitin-mediated degradation in plasma cells.',
    narrative: 'Repurposing legacy sedative mechanisms into powerful immunomodulatory treatments for hematological malignancies.',
    marketOpportunity: '$2.5B rare malignancy sector.',
    trialTimeline: 'FDA Approved / Post-Market Phase 4 surveillance.',
    evidence: [
      { title: 'PMC11240591: Thalidomide in Myeloma', source: 'PMC', url: 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11240591/' },
      { title: 'NEJMoa053583: Clinical Research Study', source: 'NEJM', url: 'https://www.nejm.org/doi/full/10.1056/NEJMoa053583' }
    ]
  },
  {
    id: 'sig-4',
    drug: 'Statins',
    target: 'HMG-CoA Reductase',
    disease: 'Cholesterol → Neuroprotection',
    category: 'Neurology',
    sourceType: 'bioRxiv / medRxiv',
    nctId: 'NCT01976936',
    confidence: '90%',
    score: 0.90,
    mechanism: 'Downregulation of mevalonate pathway intermediates, decreasing neuroinflammation and vascular risk factors.',
    narrative: 'Lipid-lowering cardiovascular medications demonstrating pleiotropic neuroprotective effects in cerebral tissue.',
    marketOpportunity: '$3.1B neurodegenerative prevention market.',
    trialTimeline: 'Phase 2/3 clinical trial tracking active.',
    evidence: [
      { title: 'PMC10619122: Statins and Neuroprotection', source: 'PMC', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10619122/' },
      { title: 'NCT01976936: Clinical Trial Registry', source: 'ClinicalTrials.gov', url: 'https://clinicaltrials.gov/study/NCT01976936' }
    ]
  }
];

export const LIVE_FEED_ITEMS = [
  "bioRxiv: New preprint extracted — Metformin pathway scoring 96% confidence for cancer prevention cross-over.",
  "ClinicalTrials.gov: NCT02607072 updated cohort metrics for Aspirin colorectal prevention.",
  "NEJM / PubMed: Thalidomide immunomodulatory mechanism verified for multiple myeloma."
];