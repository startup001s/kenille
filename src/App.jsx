import React, { useState } from 'react';
import {
  Scale,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  FileText,
  ShieldCheck,
  BellRing,
  ClipboardList,
  History,
  Landmark,
  HeartPulse,
  ShieldAlert,
  Building2,
  Briefcase,
  Sparkles,
  SearchCheck,
  Layers,
  Menu,
  X,
  RotateCcw,
  FileCheck2,
  Clock,
  Users
} from 'lucide-react';

export default function App() {
  const [heroEmail, setHeroEmail] = useState('');
  const [bottomEmail, setBottomEmail] = useState('');
  const [submittedHero, setSubmittedHero] = useState(false);
  const [submittedBottom, setSubmittedBottom] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive 6-Stage Regulatory Workflow Stepper State
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  // Interactive "What Changed & Does It Affect Us?" Impact Lab State
  const [selectedRuleKey, setSelectedRuleKey] = useState('privacy'); // 'privacy' | 'insurance' | 'gov'
  const [analysisPhase, setAnalysisPhase] = useState('revealed'); // 'idle' | 'analyzing' | 'revealed'
  const [completedTasks, setCompletedTasks] = useState({});

  // Interactive 5-Industry Compliance Explorer State
  const [activeSector, setActiveSector] = useState('fintech');

  // Interactive Audit Trail Packet Generator State
  const [auditPacketExported, setAuditPacketExported] = useState(false);

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (heroEmail.trim()) setSubmittedHero(true);
  };

  const handleBottomSubmit = (e) => {
    e.preventDefault();
    if (bottomEmail.trim()) setSubmittedBottom(true);
  };

  const triggerRuleAnalysis = () => {
    setAnalysisPhase('analyzing');
    setTimeout(() => {
      setAnalysisPhase('revealed');
    }, 1450);
  };

  const switchRuleScenario = (ruleKey) => {
    setSelectedRuleKey(ruleKey);
    setAnalysisPhase('revealed');
  };

  const toggleDepartmentTask = (taskId) => {
    setCompletedTasks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  };

  const sixStageWorkflow = [
    {
      num: '01',
      title: 'Regulation Changes',
      tag: '24/7 Horizon Scanning',
      headline: 'A new rule or regulatory amendment is published.',
      detail:
        'Kenille watches federal agencies, financial regulators, healthcare authorities, and industry rulebooks around the clock—catching updates the minute they are released.',
      contrast: 'Replaces manual reading of hundreds of dense regulatory bulletins and newsletters.'
    },
    {
      num: '02',
      title: 'AI Analyzes Change',
      tag: 'Plain-English Breakdown',
      headline: 'Translates legal text into what changed and whether it applies to you.',
      detail:
        'Instead of dumping 150 pages of legal jargon on your desk, Kenille summarizes the exact change, effective deadline, and business impact in clear, plain language.',
      contrast: 'Cuts weeks of initial legal reading down to ten seconds.'
    },
    {
      num: '03',
      title: 'Affected Controls Identified',
      tag: 'Exact Policy Mapping',
      headline: 'Pinpoints every internal policy and procedure impacted by the rule.',
      detail:
        'Cross-checks the new requirement against your existing company policies—highlighting the exact sections in your Privacy Policy, Data Retention Policy, or Security Procedure that need revision.',
      contrast: 'Zero guesswork about which internal documents are out of date.'
    },
    {
      num: '04',
      title: 'Tasks Assigned',
      tag: 'Cross-Department Routing',
      headline: 'Creates and assigns clear action items to Legal, Engineering, and Compliance.',
      detail:
        'Automatically breaks the regulatory update into plain-English tasks with due dates and sends them to the exact owners responsible for making the changes.',
      contrast: 'Eliminates endless email chains and spreadsheet task trackers.'
    },
    {
      num: '05',
      title: 'Policy Updated',
      tag: 'Guided Revision Workspace',
      headline: 'Teams update internal policies and system controls in one shared record.',
      detail:
        'Legal drafts updated policy language, Engineering confirms system retention rules, and Compliance verifies every requirement is satisfied before the deadline.',
      contrast: 'Every revision is tracked side-by-side against the original regulation.'
    },
    {
      num: '06',
      title: 'Executive Approval',
      tag: 'Audit-Ready Sign-Off',
      headline: 'Leadership reviews, approves, and seals a permanent compliance record.',
      detail:
        'Chief Compliance Officers and General Counsel sign off in one click—automatically storing timestamped proof for regulators, auditors, and enterprise clients.',
      contrast: 'Walk into any regulatory exam with 100% documented proof.'
    }
  ];

  const regulatoryScenarios = {
    privacy: {
      tabLabel: 'Data & Consumer Privacy Rule',
      bulletinCode: 'REG-2026-418 • Consumer Data & Breach Notification Amendment',
      impact: 'HIGH',
      impactBadge: 'bg-[#B91C1C] text-white',
      borderColor: 'border-[#B91C1C]',
      whatChanged:
        'Regulators shortened customer data deletion windows from 45 days to 15 days and mandated stricter encryption & retention limits for inactive customer records.',
      doesItAffectUs:
        'YES — Applies directly to your customer onboarding records, cloud storage archives, and third-party vendor data transfers.',
      affectedPolicies: [
        'Privacy Policy (Section 4.2 — Customer Deletion Rights)',
        'Data Retention Policy (Section 2.1 — Inactive Account Archives)',
        'Security Procedure (Section 7.4 — Incident Notification Timeline)'
      ],
      departments: ['Legal', 'Engineering', 'Compliance'],
      tasks: [
        {
          id: 't-priv-1',
          dept: 'Legal',
          owner: 'General Counsel Office',
          action: 'Update Privacy Policy Section 4.2 to reflect the mandatory 15-day customer deletion guarantee.'
        },
        {
          id: 't-priv-2',
          dept: 'Engineering',
          owner: 'Platform & Data Team',
          action: 'Adjust automated archive purge schedule in Data Retention rules from 45 days to 15 days.'
        },
        {
          id: 't-priv-3',
          dept: 'Compliance',
          owner: 'Compliance Lead',
          action: 'Update Security Procedure incident timeline and log sign-off evidence for annual audit.'
        }
      ]
    },
    insurance: {
      tabLabel: 'Insurance & Claims Fairness Update',
      bulletinCode: 'INS-2026-109 • Automated Underwriting & Claims Disclosure Rule',
      impact: 'HIGH',
      impactBadge: 'bg-[#B91C1C] text-white',
      borderColor: 'border-[#B91C1C]',
      whatChanged:
        'State insurance supervisors now require plain-English written explanations within 5 business days whenever an automated system flags or denies a policyholder claim.',
      doesItAffectUs:
        'YES — Directly affects your claims review workflows, policyholder notice templates, and vendor underwriting guidelines.',
      affectedPolicies: [
        'Claims Handling Standard Operating Procedure',
        'Policyholder Disclosure & Notice Policy',
        'Third-Party Underwriting Oversight Procedure'
      ],
      departments: ['Compliance', 'Legal', 'Engineering'],
      tasks: [
        {
          id: 't-ins-1',
          dept: 'Compliance',
          owner: 'Insurance Compliance Officer',
          action: 'Revise Claims Handling Procedure to enforce the strict 5-business-day notice deadline.'
        },
        {
          id: 't-ins-2',
          dept: 'Legal',
          owner: 'Regulatory Counsel',
          action: 'Approve plain-English adverse-action explanation templates for policyholder letters.'
        },
        {
          id: 't-ins-3',
          dept: 'Engineering',
          owner: 'Claims Systems Team',
          action: 'Add automated 5-day countdown alerts to claims review queues.'
        }
      ]
    },
    gov: {
      tabLabel: 'Government Supplier Security Mandate',
      bulletinCode: 'FED-2026-882 • Public Sector Contractor Recordkeeping & Access Rule',
      impact: 'MEDIUM-HIGH',
      impactBadge: 'bg-[#B45309] text-white',
      borderColor: 'border-[#B45309]',
      whatChanged:
        'Government suppliers handling agency operational data must enforce multi-factor login verification for all subcontractors and retain access logs for 36 months.',
      doesItAffectUs:
        'YES — Impacts your public-sector contract renewals, contractor access rules, and security log retention schedules.',
      affectedPolicies: [
        'Security Procedure (Subcontractor Access Controls)',
        'Data Retention Policy (36-Month Audit Log Storage)',
        'Government Contract Compliance Checklist'
      ],
      departments: ['Engineering', 'Compliance', 'Legal'],
      tasks: [
        {
          id: 't-gov-1',
          dept: 'Engineering',
          owner: 'IT & Security Operations',
          action: 'Extend security access log retention from 12 months to 36 months across contractor systems.'
        },
        {
          id: 't-gov-2',
          dept: 'Compliance',
          owner: 'Public Sector Compliance Lead',
          action: 'Verify 100% multi-factor login coverage across active subcontractor accounts.'
        },
        {
          id: 't-gov-3',
          dept: 'Legal',
          owner: 'Contracts & Procurement Counsel',
          action: 'Insert updated 36-month recordkeeping clause into new subcontractor agreements.'
        }
      ]
    }
  };

  const currentRule = regulatoryScenarios[selectedRuleKey];

  const industrySectors = {
    fintech: {
      name: 'Fintech',
      icon: Landmark,
      headline: 'Launch financial products faster without tripping over shifting payment and lending rules.',
      summary:
        'Fintech companies face rapid updates across payment rules, anti-fraud checks, consumer disclosures, and banking partner standards. Kenille maps every change directly to your internal policies and product workflows.',
      monitoredAreas: [
        'Payment processing & consumer protection updates',
        'Anti-money laundering & identity verification rules',
        'Sponsor bank compliance & data privacy mandates'
      ]
    },
    insurance: {
      name: 'Insurance',
      icon: ShieldCheck,
      headline: 'Stay ahead of multi-state underwriting, claims, and policyholder notice mandates.',
      summary:
        'Insurers and MGAs juggle overlapping state and national rulebooks. Kenille identifies exactly which claims procedures, policy disclosures, and vendor controls need updating—before market-conduct exams occur.',
      monitoredAreas: [
        'State-by-state claims handling & notice deadlines',
        'Automated underwriting transparency & fairness rules',
        'Policyholder data protection & retention standards'
      ]
    },
    healthcare: {
      name: 'Healthcare',
      icon: HeartPulse,
      headline: 'Protect patient privacy, billing accuracy, and clinical operations continuously.',
      summary:
        'Healthcare organizations and digital health providers operate under strict patient privacy, interoperability, and accreditation rules. Kenille turns every regulatory update into clear tasks for Legal, Clinical Ops, and IT.',
      monitoredAreas: [
        'Patient privacy & health record retention rules',
        'Digital health interoperability & security safeguards',
        'Billing compliance & accreditation standard updates'
      ]
    },
    financial: {
      name: 'Financial Services',
      icon: Building2,
      headline: 'Replace sprawling compliance spreadsheets with continuous institutional oversight.',
      summary:
        'Banks, lenders, and wealth managers operate under hundreds of overlapping supervisory requirements. Kenille connects every regulatory change directly to internal controls, owner sign-offs, and board-ready audit trails.',
      monitoredAreas: [
        'Supervisory examination & operational resilience rules',
        'Recordkeeping, reporting & customer disclosure mandates',
        'Third-party service provider governance requirements'
      ]
    },
    government: {
      name: 'Government Suppliers',
      icon: Briefcase,
      headline: 'Win and keep public-sector contracts with effortless regulatory readiness.',
      summary:
        'Companies supplying software or services to government agencies must prove strict adherence to evolving security, privacy, and procurement rules. Kenille ensures your policies never fall behind contract requirements.',
      monitoredAreas: [
        'Public-sector cybersecurity & access control standards',
        'Subcontractor oversight & audit log retention rules',
        'Contract eligibility & regulatory reporting updates'
      ]
    }
  };

  const activeIndustry = industrySectors[activeSector];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#0B192C] gazette-canvas relative">

      {/* SECTION 1: INSTITUTIONAL REGULATORY GAZETTE HEADER */}
      <div className="bg-[#0B192C] text-[#FAF7F2] text-[11px] font-bold tracking-wider uppercase py-2.5 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="text-amber-400 flex items-center">
            <span className="w-2 h-2 rounded-full bg-amber-400 mr-2 animate-ping"></span>
            Continuous Regulatory Monitoring Active
          </span>
          <div className="hidden md:flex items-center space-x-8 text-white/75">
            <span>Core Question: <strong className="text-white">What Changed &amp; Does It Affect Us?</strong></span>
            <span>Sectors: <strong className="text-amber-300">Fintech • Insurance • Healthcare • Finance • Gov Suppliers</strong></span>
          </div>
          <span className="text-white/60">Kenille.com • 2026</span>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#0B192C]/15">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-[#0B192C] text-white flex items-center justify-center rounded-lg shadow-sm">
              <Scale className="h-5 w-5 text-amber-400" />
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-[#0B192C] block leading-none">
                Kenille<span className="text-[#B45309]">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B192C]/55">
                Regulatory Change Command
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-8 text-xs font-bold uppercase tracking-widest text-[#0B192C]/75">
            <a href="#response-workflow" className="hover:text-[#B45309] transition-colors">
              6-Step Workflow
            </a>
            <a href="#impact-lab" className="hover:text-[#B45309] transition-colors">
              Impact &amp; Task Router
            </a>
            <a href="#regulated-sectors" className="hover:text-[#B45309] transition-colors">
              Industries Served
            </a>
            <a href="#audit-proof" className="hover:text-[#B45309] transition-colors">
              Audit Trail
            </a>
          </nav>

          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="#early-access"
              className="px-6 py-3 bg-[#0B192C] hover:bg-[#B45309] text-white text-xs font-bold uppercase tracking-widest rounded-lg transition-colors"
            >
              Join Private Testing
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="lg:hidden p-2 rounded-lg border border-[#0B192C]/20 text-[#0B192C]"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#0B192C]/15 px-6 py-6 space-y-4">
            <a href="#response-workflow" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0B192C]">
              6-Step Regulatory Workflow
            </a>
            <a href="#impact-lab" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0B192C]">
              Live Impact &amp; Task Router
            </a>
            <a href="#regulated-sectors" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0B192C]">
              Regulated Industries
            </a>
            <a href="#audit-proof" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-bold text-[#0B192C]">
              Tamper-Proof Audit Trail
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 bg-[#0B192C] text-white text-xs font-bold uppercase tracking-widest rounded-lg"
            >
              Request Early Access
            </a>
          </div>
        )}
      </header>

      {/* SECTION 2: EDITORIAL SPLIT-DOSSIER HERO + LIVE HIGH-IMPACT REGULATORY ALERT */}
      <section className="pt-14 pb-24 px-6 border-b border-[#0B192C]/15">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left 6 Columns: Executive Statement & Email Submission */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-300 text-[#B45309] text-xs font-bold uppercase tracking-widest mb-8">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Always-On Regulatory Change Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-[#0B192C] leading-[1.05] mb-7">
              Regulations change every day. <span className="text-[#B45309]">Know immediately what changed—and if it affects you.</span>
            </h1>

            <p className="text-lg sm:text-xl text-[#0B192C]/75 leading-relaxed mb-10">
              Regulated companies operate under hundreds of strict rules that shift constantly. Kenille continuously monitors regulatory updates, identifies which internal policies and controls are affected, assigns clear tasks to Legal, Engineering, and Compliance, and records every approval in a complete audit trail.
            </p>

            {/* Hero Private Testing Form */}
            <div className="max-w-xl">
              {!submittedHero ? (
                <form
                  onSubmit={handleHeroSubmit}
                  className="flex flex-col sm:flex-row gap-3 p-2 bg-white rounded-xl border-2 border-[#0B192C] shadow-[6px_6px_0px_#0B192C]"
                >
                  <input
                    type="email"
                    required
                    value={heroEmail}
                    onChange={(e) => setHeroEmail(e.target.value)}
                    placeholder="Enter your corporate compliance or legal email..."
                    className="w-full px-4 py-3.5 text-[#0B192C] placeholder-[#0B192C]/45 focus:outline-none text-base font-medium"
                  />
                  <button
                    type="submit"
                    className="px-7 py-3.5 bg-[#0B192C] hover:bg-[#B45309] text-white font-bold uppercase tracking-widest text-xs rounded-lg whitespace-nowrap transition-colors flex items-center justify-center cursor-pointer"
                  >
                    Request Early Access <ArrowRight className="ml-2 h-4 w-4 text-amber-400" />
                  </button>
                </form>
              ) : (
                <div className="p-6 bg-white rounded-xl border-2 border-[#047857] shadow-[6px_6px_0px_#047857] flex items-start space-x-4">
                  <CheckCircle2 className="h-7 w-7 text-[#047857] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-black text-[#0B192C] text-sm uppercase tracking-wider">
                      Private Testing Request Confirmed
                    </h4>
                    <p className="text-sm text-[#0B192C]/80 mt-1">
                      Your regulatory command workspace request is confirmed. Our compliance onboarding specialists will be in touch with you shortly.
                    </p>
                  </div>
                </div>
              )}
              <p className="text-xs text-[#0B192C]/55 mt-4 font-medium">
                Trusted by Compliance, Legal, Risk, and Operations leaders across regulated industries.
              </p>
            </div>
          </div>

          {/* Right 6 Columns: Live High-Impact Regulatory Dossier Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl border-2 border-[#0B192C] shadow-[10px_10px_0px_#0B192C] overflow-hidden">
              <div className="bg-[#0B192C] text-white px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2.5">
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                  <span className="text-xs font-black uppercase tracking-widest">
                    New Regulation Detected
                  </span>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#B91C1C] text-white text-xs font-black uppercase tracking-wider">
                  Impact: HIGH
                </span>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="p-4 rounded-xl bg-rose-50/80 border border-rose-200">
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#B91C1C] block mb-1">
                    Plain-English Regulatory Assessment
                  </span>
                  <p className="text-sm font-bold text-[#0B192C] leading-relaxed">
                    New data-protection and record-retention rule directly affects how long your company stores customer files and how quickly security updates must be documented.
                  </p>
                </div>

                {/* Affected Policies & Departments Two-Column Split */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-[#FAF7F2] border border-[#0B192C]/12">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#0B192C]/55 block mb-3">
                      Affected Policies
                    </span>
                    <ul className="space-y-2.5 text-sm font-black text-[#0B192C]">
                      <li className="flex items-center">
                        <FileText className="h-4 w-4 text-[#B91C1C] mr-2 shrink-0" />
                        Privacy Policy
                      </li>
                      <li className="flex items-center">
                        <FileText className="h-4 w-4 text-[#B91C1C] mr-2 shrink-0" />
                        Data Retention Policy
                      </li>
                      <li className="flex items-center">
                        <FileText className="h-4 w-4 text-[#B91C1C] mr-2 shrink-0" />
                        Security Procedure
                      </li>
                    </ul>
                  </div>

                  <div className="p-5 rounded-xl bg-[#FAF7F2] border border-[#0B192C]/12">
                    <span className="text-[11px] font-black uppercase tracking-widest text-[#0B192C]/55 block mb-3">
                      Departments Assigned
                    </span>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {['Legal', 'Engineering', 'Compliance'].map((dept) => (
                        <span
                          key={dept}
                          className="px-3 py-1 rounded-lg bg-[#0B192C] text-white text-xs font-bold"
                        >
                          {dept}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#0B192C]/70 font-medium">
                      3 policy update tasks created automatically with deadline tracking.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#0B192C]/10 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#047857] flex items-center">
                    <CheckCircle2 className="h-4 w-4 mr-1.5" />
                    Audit Trail Recording Active
                  </span>
                  <a
                    href="#impact-lab"
                    className="text-xs font-black uppercase tracking-widest text-[#B45309] hover:text-[#0B192C] inline-flex items-center"
                  >
                    Test Live Impact Router <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SECTION 3: INTERACTIVE 6-STAGE REGULATORY RESPONSE PIPELINE */}
      <section id="response-workflow" className="py-24 px-6 bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-widest block mb-3">
              From Rule Change to Approved Policy
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight mb-4">
              Six compliance stages connected in one unbroken chain.
            </h2>
            <p className="text-lg text-white/75">
              Click any step below to see how Kenille turns incoming regulatory changes into updated internal policies and executive approvals without spreadsheet chaos.
            </p>
          </div>

          {/* 6 Interactive Step Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
            {sixStageWorkflow.map((step, index) => (
              <button
                key={index}
                onClick={() => setActiveWorkflowStep(index)}
                className={`p-4 rounded-xl text-left border transition-all cursor-pointer ${
                  activeWorkflowStep === index
                    ? 'bg-amber-500 text-[#0B192C] border-amber-400 shadow-lg'
                    : 'bg-white/5 text-white border-white/15 hover:border-amber-400/60'
                }`}
              >
                <span
                  className={`text-xs font-black block mb-1 ${
                    activeWorkflowStep === index ? 'text-[#0B192C]' : 'text-amber-400'
                  }`}
                >
                  Step {step.num}
                </span>
                <span className="font-bold text-sm leading-snug block">{step.title}</span>
              </button>
            ))}
          </div>

          {/* Active Stage Detail Box */}
          <div className="bg-white text-[#0B192C] rounded-2xl p-8 sm:p-10 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-[#B45309] text-xs font-black uppercase tracking-wider mb-3">
                Stage {sixStageWorkflow[activeWorkflowStep].num} • {sixStageWorkflow[activeWorkflowStep].tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B192C] mb-3">
                {sixStageWorkflow[activeWorkflowStep].headline}
              </h3>
              <p className="text-base text-[#0B192C]/75 leading-relaxed">
                {sixStageWorkflow[activeWorkflowStep].detail}
              </p>
            </div>

            <div className="lg:col-span-5 p-6 rounded-xl bg-[#FAF7F2] border border-[#0B192C]/15">
              <span className="text-xs font-black uppercase tracking-widest text-[#047857] block mb-2">
                Why Compliance Teams Love This
              </span>
              <p className="text-sm sm:text-base font-bold text-[#0B192C] leading-relaxed">
                {sixStageWorkflow[activeWorkflowStep].contrast}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: INTERACTIVE "WHAT CHANGED & DOES IT AFFECT US?" IMPACT & TASK ROUTER */}
      <section id="impact-lab" className="py-24 px-6 border-b border-[#0B192C]/15">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
              Interactive Impact &amp; Policy Task Router
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight mb-4">
              Test how Kenille answers: “What changed, and does it affect us?”
            </h2>
            <p className="text-lg text-[#0B192C]/70">
              Select a regulatory update below, inspect the exact policies affected, and check off the action tasks created for Legal, Engineering, and Compliance.
            </p>
          </div>

          {/* 3 Regulatory Bulletin Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <button
              onClick={() => switchRuleScenario('privacy')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedRuleKey === 'privacy'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-white text-[#0B192C] border-[#0B192C]/15 hover:border-[#B45309]'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-rose-400 block mb-1">
                Bulletin 01 • High Impact
              </span>
              <span className="font-black text-base block">{regulatoryScenarios.privacy.tabLabel}</span>
            </button>

            <button
              onClick={() => switchRuleScenario('insurance')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedRuleKey === 'insurance'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-white text-[#0B192C] border-[#0B192C]/15 hover:border-[#B45309]'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-rose-400 block mb-1">
                Bulletin 02 • High Impact
              </span>
              <span className="font-black text-base block">{regulatoryScenarios.insurance.tabLabel}</span>
            </button>

            <button
              onClick={() => switchRuleScenario('gov')}
              className={`p-5 rounded-xl text-left border-2 transition-all cursor-pointer ${
                selectedRuleKey === 'gov'
                  ? 'bg-[#0B192C] text-white border-[#0B192C]'
                  : 'bg-white text-[#0B192C] border-[#0B192C]/15 hover:border-[#B45309]'
              }`}
            >
              <span className="text-[11px] font-black uppercase tracking-widest text-amber-400 block mb-1">
                Bulletin 03 • Medium-High Impact
              </span>
              <span className="font-black text-base block">{regulatoryScenarios.gov.tabLabel}</span>
            </button>
          </div>

          {/* Interactive Dossier Analysis Panel */}
          <div className={`bg-white rounded-2xl border-2 ${currentRule.borderColor} shadow-xl overflow-hidden`}>
            <div className="bg-[#0B192C] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-amber-400 block">
                  {currentRule.bulletinCode}
                </span>
                <h3 className="text-xl sm:text-2xl font-black">{currentRule.tabLabel}</h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={triggerRuleAnalysis}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold uppercase tracking-wider flex items-center cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 mr-1.5" /> Re-Analyze Rule
                </button>
                <span className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${currentRule.impactBadge}`}>
                  Impact: {currentRule.impact}
                </span>
              </div>
            </div>

            {analysisPhase === 'analyzing' ? (
              <div className="p-12 text-center">
                <div className="max-w-md mx-auto h-2 bg-[#0B192C]/10 rounded-full overflow-hidden mb-4">
                  <div className="w-1/2 h-full bg-[#B45309] animate-gazette-sweep"></div>
                </div>
                <p className="text-sm font-black uppercase tracking-wider text-[#0B192C]">
                  Comparing Regulatory Change Against Company Policies, Controls &amp; Departments...
                </p>
              </div>
            ) : (
              <div className="p-6 sm:p-8 space-y-8">
                {/* What Changed & Does It Affect Us Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl bg-[#FAF7F2] border border-[#0B192C]/12">
                    <span className="text-xs font-black uppercase tracking-widest text-[#B45309] block mb-2">
                      1. What Changed?
                    </span>
                    <p className="text-sm sm:text-base font-medium text-[#0B192C]/85 leading-relaxed">
                      {currentRule.whatChanged}
                    </p>
                  </div>

                  <div className="p-6 rounded-xl bg-rose-50/70 border border-rose-200">
                    <span className="text-xs font-black uppercase tracking-widest text-[#B91C1C] block mb-2">
                      2. Does It Affect Us?
                    </span>
                    <p className="text-sm sm:text-base font-bold text-[#0B192C] leading-relaxed">
                      {currentRule.doesItAffectUs}
                    </p>
                  </div>
                </div>

                {/* Affected Policies Row */}
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#0B192C]/60 block mb-3">
                    3. Internal Policies &amp; Procedures Flagged for Update
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {currentRule.affectedPolicies.map((policy, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#FAF7F2] border border-[#0B192C]/15 flex items-start space-x-2.5"
                      >
                        <FileText className="h-5 w-5 text-[#B91C1C] shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm font-black text-[#0B192C]">{policy}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interactive Cross-Department Task List */}
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-black uppercase tracking-widest text-[#0B192C]/60">
                      4. Auto-Created Department Tasks (Click to Approve Completion)
                    </span>
                    <span className="text-xs font-bold text-[#047857]">
                      Departments: {currentRule.departments.join(' • ')}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {currentRule.tasks.map((task) => {
                      const isDone = !!completedTasks[task.id];
                      return (
                        <div
                          key={task.id}
                          onClick={() => toggleDepartmentTask(task.id)}
                          className={`p-4 sm:p-5 rounded-xl border-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all cursor-pointer ${
                            isDone
                              ? 'bg-emerald-50/80 border-[#047857]'
                              : 'bg-white border-[#0B192C]/15 hover:border-[#B45309]'
                          }`}
                        >
                          <div className="flex items-start space-x-3.5">
                            <span
                              className={`px-3 py-1 rounded-lg text-xs font-black uppercase tracking-wider shrink-0 ${
                                isDone ? 'bg-[#047857] text-white' : 'bg-[#0B192C] text-white'
                              }`}
                            >
                              {task.dept}
                            </span>
                            <div>
                              <p
                                className={`text-sm font-bold ${
                                  isDone ? 'line-through text-[#0B192C]/50' : 'text-[#0B192C]'
                                }`}
                              >
                                {task.action}
                              </p>
                              <span className="text-xs text-[#0B192C]/55 font-medium">
                                Assigned Owner: {task.owner}
                              </span>
                            </div>
                          </div>

                          <span
                            className={`px-3.5 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider whitespace-nowrap self-start sm:self-center ${
                              isDone
                                ? 'bg-[#047857] text-white'
                                : 'bg-[#FAF7F2] text-[#0B192C] border border-[#0B192C]/15'
                            }`}
                          >
                            {isDone ? '✓ Policy Updated & Logged' : 'Mark Policy Updated'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE 5-INDUSTRY COMPLIANCE EXPLORER */}
      <section id="regulated-sectors" className="py-24 px-6 bg-white border-b border-[#0B192C]/15">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-14">
            <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
              Built for Highly Regulated Industries
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight mb-4">
              Tailored to the exact rulebooks governing your sector.
            </h2>
            <p className="text-lg text-[#0B192C]/70">
              Select your industry below to see how Kenille tracks rule changes and protects your internal policies from regulatory surprises.
            </p>
          </div>

          {/* 5 Sector Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
            {Object.entries(industrySectors).map(([key, sector]) => {
              const IconComp = sector.icon;
              return (
                <button
                  key={key}
                  onClick={() => setActiveSector(key)}
                  className={`p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    activeSector === key
                      ? 'bg-[#0B192C] text-white border-[#0B192C] shadow-lg'
                      : 'bg-[#FAF7F2] text-[#0B192C] border-[#0B192C]/12 hover:border-[#B45309]'
                  }`}
                >
                  <IconComp
                    className={`h-6 w-6 mb-2.5 ${
                      activeSector === key ? 'text-amber-400' : 'text-[#B45309]'
                    }`}
                  />
                  <span className="font-black text-sm block">{sector.name}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Industry Detail Card */}
          <div className="rounded-2xl bg-[#FAF7F2] border-2 border-[#0B192C] p-8 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-black uppercase tracking-widest text-[#B45309] block mb-2">
                {activeIndustry.name} Regulatory Command
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#0B192C] mb-4">
                {activeIndustry.headline}
              </h3>
              <p className="text-base text-[#0B192C]/75 leading-relaxed">
                {activeIndustry.summary}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-[#0B192C]/15">
              <span className="text-xs font-black uppercase tracking-widest text-[#0B192C]/55 block mb-4">
                Continuously Monitored Rule Areas
              </span>
              <ul className="space-y-3">
                {activeIndustry.monitoredAreas.map((area, i) => (
                  <li key={i} className="flex items-start text-sm font-bold text-[#0B192C]">
                    <CheckCircle2 className="h-5 w-5 text-[#047857] mr-2.5 shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OVER-EXAGGERATED 7-PILLAR PLATFORM CAPABILITIES */}
      <section className="py-24 px-6 border-b border-[#0B192C]/15">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16">
            <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
              Total Regulatory Mastery
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight mb-4">
              Never miss a regulatory deadline or fail an audit again.
            </h2>
            <p className="text-lg text-[#0B192C]/70">
              Kenille replaces disconnected spreadsheets, inbox alerts, and manual policy binders with seven powerful capabilities that keep your entire organization continuously compliant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <div className="dossier-card p-8 rounded-2xl">
              <BellRing className="h-8 w-8 text-[#B45309] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                24/7 Regulatory Monitoring
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Watches hundreds of regulatory bodies, agencies, and industry rulebooks around the clock—catching every rule update the instant it is published.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl">
              <SearchCheck className="h-8 w-8 text-[#047857] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                Instant Plain-English Change Analysis
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Breaks down complex regulatory language into crystal-clear summaries so executives immediately understand what changed without reading hundreds of pages.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl">
              <ShieldAlert className="h-8 w-8 text-[#B91C1C] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                Pinpoint Impact Assessment
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Scores every update as High, Medium, or Low impact based on your exact business operations—filtering out irrelevant noise so teams focus only on what matters.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl">
              <Layers className="h-8 w-8 text-[#0B192C] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                Automated Compliance Mapping
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Connects every external regulation directly to your internal controls, procedures, and obligations—showing immediately where gaps exist.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl">
              <FileText className="h-8 w-8 text-[#B45309] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                Living Policy Management
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Keeps your Privacy Policy, Data Retention Policy, Security Procedures, and operating manuals current with guided edits and version history.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl">
              <ClipboardList className="h-8 w-8 text-[#047857] mb-5" />
              <h3 className="text-xl font-black text-[#0B192C] mb-2">
                Cross-Department Task Workflows
              </h3>
              <p className="text-sm text-[#0B192C]/75 leading-relaxed">
                Routes clear action items to Legal, Engineering, Compliance, and Operations automatically—tracking progress and executive approvals in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: INTERACTIVE TAMPER-PROOF AUDIT TRAIL & REGULATOR PROOF INSPECTOR */}
      <section id="audit-proof" className="py-24 px-6 bg-white border-b border-[#0B192C]/15">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
                Pillar 07 • Tamper-Proof Audit Trail
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight">
                Prove every compliance decision to auditors in one click.
              </h2>
            </div>

            {!auditPacketExported ? (
              <button
                onClick={() => setAuditPacketExported(true)}
                className="px-6 py-3.5 bg-[#0B192C] hover:bg-[#047857] text-white text-xs font-black uppercase tracking-widest rounded-xl transition-colors inline-flex items-center cursor-pointer shrink-0"
              >
                <FileCheck2 className="h-4 w-4 mr-2 text-amber-400" />
                Generate Regulator Audit Packet
              </button>
            ) : (
              <span className="px-5 py-3 rounded-xl bg-emerald-50 border border-[#047857] text-[#047857] text-xs font-black uppercase tracking-wider inline-flex items-center">
                <CheckCircle2 className="h-4 w-4 mr-2" /> Audit Proof Dossier Sealed
              </span>
            )}
          </div>

          <div className="rounded-2xl border-2 border-[#0B192C] overflow-hidden shadow-xl">
            <div className="bg-[#0B192C] text-white px-6 py-4 text-xs font-bold uppercase tracking-widest flex justify-between">
              <span>Permanent Regulatory Audit Log — Record #KN-2026-841</span>
              <span className="text-emerald-300">100% Verifiable</span>
            </div>

            <div className="divide-y divide-[#0B192C]/12 bg-[#FAF7F2]">
              {[
                {
                  time: 'Nov 14, 2026 • 08:12 AM',
                  event: 'New Regulation Detected & Analyzed',
                  actor: 'Kenille Regulatory Monitor',
                  detail: 'Flagged HIGH IMPACT on Privacy Policy, Data Retention Policy & Security Procedure.'
                },
                {
                  time: 'Nov 14, 2026 • 08:13 AM',
                  event: 'Department Tasks Dispatched',
                  actor: 'Automated Workflow Router',
                  detail: 'Assigned revision tasks to Legal, Engineering, and Compliance owners.'
                },
                {
                  time: 'Nov 18, 2026 • 02:45 PM',
                  event: 'Policies & System Retention Rules Updated',
                  actor: 'General Counsel & Engineering Lead',
                  detail: 'Updated 15-day deletion clause and automated archive purge schedule.'
                },
                {
                  time: 'Nov 19, 2026 • 10:05 AM',
                  event: 'Executive Compliance Sign-Off Sealed',
                  actor: 'Chief Compliance Officer',
                  detail: 'Approved ahead of regulatory deadline with full side-by-side policy proof.'
                }
              ].map((entry, idx) => (
                <div key={idx} className="p-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-black text-[#B45309] block">{entry.time}</span>
                    <h4 className="font-black text-base text-[#0B192C]">{entry.event}</h4>
                    <p className="text-xs sm:text-sm text-[#0B192C]/75 mt-0.5">{entry.detail}</p>
                  </div>
                  <span className="px-3 py-1 rounded-lg bg-white border border-[#0B192C]/15 text-xs font-bold text-[#0B192C] self-start sm:self-center whitespace-nowrap">
                    {entry.actor}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: MANUAL SPREADSHEETS VS. KENILLE COMPARISON TABLE */}
      <section className="py-24 px-6 border-b border-[#0B192C]/15">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
              Why Regulated Leaders Switch
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight">
              Manual regulatory tracking vs. Kenille.
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border-2 border-[#0B192C] shadow-xl">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#0B192C] text-white text-xs uppercase tracking-widest">
                  <th className="p-5 font-bold">Compliance Challenge</th>
                  <th className="p-5 font-bold text-rose-300">Manual Newsletters &amp; Spreadsheets</th>
                  <th className="p-5 font-bold text-amber-300">With Kenille</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B192C]/12 bg-white">
                <tr>
                  <td className="p-5 font-black text-[#0B192C]">Spotting Rule Changes</td>
                  <td className="p-5 text-[#0B192C]/65">Hours spent reading dense regulatory bulletins</td>
                  <td className="p-5 font-bold text-[#047857]">24/7 continuous monitoring with instant summaries</td>
                </tr>
                <tr className="bg-[#FAF7F2]">
                  <td className="p-5 font-black text-[#0B192C]">Policy Impact Mapping</td>
                  <td className="p-5 text-[#0B192C]/65">Manual guessing across dozens of policy files</td>
                  <td className="p-5 font-bold text-[#047857]">Exact affected policies &amp; sections flagged automatically</td>
                </tr>
                <tr>
                  <td className="p-5 font-black text-[#0B192C]">Department Coordination</td>
                  <td className="p-5 text-[#0B192C]/65">Chasing Legal, Engineering &amp; Compliance by email</td>
                  <td className="p-5 font-bold text-[#047857]">Auto-assigned tasks with due dates &amp; sign-offs</td>
                </tr>
                <tr className="bg-[#FAF7F2]">
                  <td className="p-5 font-black text-[#0B192C]">Regulatory Audits</td>
                  <td className="p-5 text-[#0B192C]/65">Scrambling to prove when policies were updated</td>
                  <td className="p-5 font-bold text-[#047857]">Permanent, timestamped audit trail ready in 1 click</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 9: IMPACT METRICS & BUILT FOR REGULATED LEADERSHIP */}
      <section className="py-24 px-6 bg-white border-b border-[#0B192C]/15">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-20">
            <div className="p-8 rounded-2xl bg-[#0B192C] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
                Faster Policy Response
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">14×</p>
              <p className="text-xs text-white/70">Turn new regulatory rules into approved policy updates in days</p>
            </div>

            <div className="p-8 rounded-2xl bg-[#0B192C] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-2">
                Regulatory Coverage
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">100%</p>
              <p className="text-xs text-white/70">Continuous monitoring across every applicable rulebook</p>
            </div>

            <div className="p-8 rounded-2xl bg-[#0B192C] text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-2">
                Missed Audit Deadlines
              </p>
              <p className="text-5xl sm:text-6xl font-black tracking-tight mb-2">Zero</p>
              <p className="text-xs text-white/70">Every required update tracked to executive sign-off</p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[#B45309] text-xs font-bold uppercase tracking-widest block mb-3">
              Engineered for Governance &amp; Risk Leaders
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#0B192C] tracking-tight">
              Built for the teams who keep your company compliant.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="dossier-card p-8 rounded-2xl bg-[#FAF7F2]">
              <Scale className="h-8 w-8 text-[#B45309] mb-5" />
              <h3 className="text-lg font-black text-[#0B192C] mb-2">Chief Compliance Officers</h3>
              <p className="text-sm text-[#0B192C]/70 leading-relaxed">
                See every regulatory change affecting your business and prove to examiners that every policy is current.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl bg-[#FAF7F2]">
              <FileText className="h-8 w-8 text-[#0B192C] mb-5" />
              <h3 className="text-lg font-black text-[#0B192C] mb-2">General Counsel &amp; Legal</h3>
              <p className="text-sm text-[#0B192C]/70 leading-relaxed">
                Stop spending billable hours hunting through regulatory updates—focus straight on high-impact policy revisions.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl bg-[#FAF7F2]">
              <ShieldCheck className="h-8 w-8 text-[#047857] mb-5" />
              <h3 className="text-lg font-black text-[#0B192C] mb-2">Risk &amp; Security Leaders</h3>
              <p className="text-sm text-[#0B192C]/70 leading-relaxed">
                Keep data retention, privacy, and security procedures aligned with evolving federal and industry rules.
              </p>
            </div>

            <div className="dossier-card p-8 rounded-2xl bg-[#FAF7F2]">
              <History className="h-8 w-8 text-[#B45309] mb-5" />
              <h3 className="text-lg font-black text-[#0B192C] mb-2">Engineering &amp; Operations</h3>
              <p className="text-sm text-[#0B192C]/70 leading-relaxed">
                Receive clear, plain-English technical tasks only when a regulatory change requires a real system update.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: BOTTOM PRIVATE TESTING INVITATION & INSTITUTIONAL FOOTER */}
      <section id="early-access" className="py-28 px-6 bg-[#0B192C] text-white relative">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-8">
            <Clock className="h-4 w-4" />
            <span>Private Early Access Program</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-black tracking-tight mb-6">
            Never get blindsided by a regulatory change again.
          </h2>

          <p className="text-lg text-white/75 mb-12 max-w-xl mx-auto">
            Join Compliance, Legal, and Risk leaders in our private testing program. Know immediately what changed, whether it affects your company, and keep every policy audit-ready.
          </p>

          <div className="max-w-lg mx-auto">
            {!submittedBottom ? (
              <form onSubmit={handleBottomSubmit} className="flex flex-col space-y-4">
                <input
                  type="email"
                  required
                  value={bottomEmail}
                  onChange={(e) => setBottomEmail(e.target.value)}
                  placeholder="Enter your work email address..."
                  className="w-full px-6 py-4 rounded-xl bg-white text-[#0B192C] placeholder-[#0B192C]/45 font-bold text-center text-base focus:outline-none focus:ring-4 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#B45309] hover:bg-amber-600 text-white font-black uppercase tracking-widest text-sm transition-colors flex items-center justify-center cursor-pointer shadow-xl"
                >
                  Join Private Testing <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </form>
            ) : (
              <div className="p-8 rounded-2xl bg-white text-[#0B192C] text-center border-2 border-[#047857] shadow-2xl">
                <CheckCircle2 className="h-12 w-12 text-[#047857] mx-auto mb-4" />
                <h4 className="font-black text-xl uppercase tracking-wide mb-2">
                  Private Testing Request Confirmed
                </h4>
                <p className="text-sm text-[#0B192C]/80">
                  Your regulatory command workspace request is confirmed. Our compliance onboarding specialists will be in touch with you shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 bg-[#FAF7F2] border-t border-[#0B192C]/15 text-xs text-[#0B192C]/60">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2.5">
            <Scale className="h-4 w-4 text-[#B45309]" />
            <span className="font-black uppercase tracking-widest text-[#0B192C]">Kenille</span>
          </div>
          <p className="font-medium">
            &copy; 2026 Kenille Inc. Regulatory Change Management &amp; Policy Compliance Intelligence.
          </p>
        </div>
      </footer>

    </div>
  );
}