import type { Guide } from './guide-types';
import type { ServiceId } from './services';
import { contentReviewDate } from './sources';

export const serviceGuides = {
  visit: {
    reviewed: contentReviewDate,
    description: 'Plan a short visit, a family stay or more time in your destination. Start with your purpose, the passport you will travel on and any existing status.',
    topics: [
      {
        title: 'Short stays and entry documents',
        text: 'For Canada, use IRCC’s travel-document checker to see whether your trip calls for a visitor visa or electronic travel authorization (eTA). For a UK trip, check which activities are permitted under the Standard Visitor rules before planning paid work, study or business meetings.',
        sources: ['ca-visit', 'uk-visit'],
      },
      {
        title: 'Longer visits with family',
        text: 'Canada has a Super Visa for qualifying parents and grandparents. Check the host and applicant requirements using the IRCC checklist, and decide whether your goal is a visit or a longer-term family move before comparing options.',
        sources: ['ca-super', 'ca-family'],
      },
      {
        title: 'Staying longer and returning later',
        text: 'IRCC uses a visitor record to extend a stay within Canada. A visitor record does not serve as a visa for a return trip. If you are already in Canada, look up the date your current stay ends and read the separate re-entry instructions before planning travel.',
        sources: ['ca-extend'],
      },
    ],
    preparation: ['Write down your travel purpose, intended dates and passport nationality.', 'If you are already abroad, note the end date on your current status document.', 'For a family visit, note who you are visiting and where they live. Keep their personal records private.'],
    questions: [
      { question: 'Should I bring a ticket or travel booking to the call?', answer: 'An outline of the trip is enough. Bring proposed travel dates and the official entry requirements you want to discuss.' },
      { question: 'Can the call tell me whether I can remain after my status expires?', answer: 'A suitably authorized professional should address that question promptly. Have your current document and its date available for them.' },
    ],
    next: 'Bring your destination, travel purpose and dates to the introductory call. If you have an official checklist, a longer appointment can help you organize your inventory against it.',
    relatedDestinations: ['canada', 'united-kingdom', 'united-states', 'new-zealand'],
  },
  study: {
    reviewed: contentReviewDate,
    description: 'Compare study, training and funding questions before you commit to a school or programme. Keep admission, immigration permission and post-study work on separate checklists.',
    topics: [
      {
        title: 'Admission and permission to study',
        text: 'Canada generally requires a study permit for foreign nationals attending designated learning institutions. Australia’s official student visa guide starts with selecting a course and obtaining an offer and confirmation of enrolment. Check the immigration requirements for the exact course and institution you are considering.',
        sources: ['ca-study', 'au-study2'],
      },
      {
        title: 'Funding and apprenticeships',
        text: 'Study UK lists partial and full funding for international students. Check the award provider’s current eligibility, deadlines and what it covers before budgeting for tuition, housing and travel. For Canadian apprenticeships, use the federal directory to find the provincial or territorial training authority and ask about intake, workplace requirements and costs.',
        sources: ['uk-scholarships', 'ca-apprenticeship'],
      },
      {
        title: 'Options after graduation',
        text: 'Canada’s Post-Graduation Work Permit is subject to its own rules for graduates of eligible institutions and programmes. New Zealand’s Post Study Work Visa also depends on an eligible qualification. Read the post-study requirements before treating work after graduation as part of your budget.',
        sources: ['ca-pgwp', 'nz-poststudy'],
      },
    ],
    preparation: ['Write down the school, exact programme, start date and intended credential.', 'List which expenses an award explicitly covers and which you would pay yourself.', 'Find the official student and post-study pages for the destination and save the relevant checklists.'],
    questions: [
      { question: 'Can Great Lakes find me a fully funded programme?', answer: 'Use the school or award provider to confirm awards and availability. A call can help you organize research questions and compare the document inventory with a checklist you bring.' },
      { question: 'Does admission establish my right to work after graduation?', answer: 'Check the destination’s post-study rules separately. Course selection and immigration permission are separate decisions.' },
    ],
    next: 'Choose an introductory call to discuss the questions you are researching, or administrative review if you already have a programme checklist and want to organize your records.',
    relatedDestinations: ['canada', 'australia', 'germany', 'new-zealand'],
  },
  work: {
    reviewed: contentReviewDate,
    description: 'For workers and employers planning cross-border employment. Identify the role, the employer’s obligations and each family member’s permissions before choosing a checklist.',
    topics: [
      {
        title: 'Open and employer-specific permits',
        text: 'Canada issues different types of work permits. An employer-specific permit may name the employer and impose limits such as location or duration. An open permit is available only in eligible situations and may still have conditions. Start with the permit type and explain the proposed work when seeking case-specific advice.',
        sources: ['ca-work'],
      },
      {
        title: 'For employers and hiring teams',
        text: 'Check whether the Canadian hire requires a Labour Market Impact Assessment (LMIA) or may use a separate route that is exempt. The employer and the worker may each have a different step to complete. Before discussing a hire, gather the occupation, duties, work location, start date and the employer’s questions about their obligations.',
        sources: ['ca-lmia', 'ca-work'],
      },
      {
        title: 'Check accompanying family members separately',
        text: 'Some family members of foreign workers in Canada may qualify for an open work permit. Eligibility depends on the current category and circumstances. Compare the official family rules and record each person’s work, study or visit plans separately.',
        sources: ['ca-spouse'],
      },
    ],
    preparation: ['Workers can note the duties, proposed employer, work location and any current permit conditions.', 'Employers can prepare a plain-language description of the role and an intended start date.', 'If your situation involves changing a job or a time-sensitive status issue, raise it promptly with an authorized professional.'],
    questions: [
      { question: 'Can I buy a job offer or an LMIA through Great Lakes?', answer: 'Great Lakes offers information and referral discussion for employer and worker inquiries. Job offers and LMIAs are outside the available service and are never for sale through Great Lakes.' },
      { question: 'Who can tell our organization which Canadian route to use?', answer: 'Ask someone authorized for employer-side immigration advice in the relevant jurisdiction. We can help you prepare questions for that discussion.' },
    ],
    next: 'Use the introductory call to identify questions for the government or an authorized professional. Have the role and destination ready.',
    relatedDestinations: ['canada', 'united-kingdom', 'united-arab-emirates', 'new-zealand'],
  },
  settle: {
    reviewed: contentReviewDate,
    description: 'Research permanent residence pathways alongside your work, language, education and location plans. Rules differ by programme, occupation and jurisdiction.',
    topics: [
      {
        title: 'Canadian federal and provincial pathways',
        text: 'Express Entry manages multiple federal skilled immigration programmes. Provincial nomination programmes have their own requirements and may have routes within or outside Express Entry. Check the specific federal or provincial stream before collecting evidence and note where you intend to live.',
        sources: ['ca-express', 'ca-pnp'],
      },
      {
        title: 'Canadian rural and community routes',
        text: 'The Rural Community Immigration Pilot and its successor programme have separate IRCC pages. Check the current intake and which instructions apply to a community recommendation before relying on one. The successor programme describes requirements involving a designated employer and community recommendation.',
        sources: ['ca-rural2', 'ca-rural-program'],
      },
      {
        title: 'Invitations and expressions of interest',
        text: 'Some skilled routes in Australia and New Zealand use an expression of interest followed by an invitation before a visa application. Read the destination’s official sequence and compare it with any plans to keep working or remain in your current country.',
        sources: ['au-skilled2', 'nz-skilled'],
      },
    ],
    preparation: ['Summarize your work history, approximate duties, education and languages without sharing document numbers.', 'List the regions where you would consider living and any offers or nominations already received.', 'Keep temporary status expiry dates and permanent residence milestones on separate timelines.'],
    questions: [
      { question: 'Can a consultation tell me my chances of being invited?', answer: 'An authorized professional can assess your circumstances against current requirements. An introductory call can help you find the official programme pages and prepare questions.' },
      { question: 'Should I bring my original documents?', answer: 'A summary is enough for the introductory call. For administrative review, have a checklist and an inventory of your records at hand.' },
    ],
    next: 'Bring a shortlist of locations and programmes. Use the appointment to organize your questions before deciding whether you need a referral.',
    relatedDestinations: ['canada', 'australia', 'new-zealand'],
  },
  family: {
    reviewed: contentReviewDate,
    description: 'Plan a move with a partner, child, parent or grandparent. Map each person’s intended stay and supporting relationship before comparing the local routes.',
    topics: [
      {
        title: 'Canadian sponsorship and longer family visits',
        text: 'IRCC lists separate sponsorship routes for spouses, partners, dependent children, parents and grandparents. Parent and grandparent sponsorship leads toward permanent residence for eligible families and has separate intake instructions. The Super Visa is a visitor route for eligible parents and grandparents.',
        sources: ['ca-family', 'ca-parents', 'ca-super'],
      },
      {
        title: 'Check the resident family member’s status',
        text: 'The UK publishes family visas for certain relationships and distinguishes them from joining someone who holds a temporary work or student visa. The UAE publishes residence sponsorship rules for eligible residents and links family members’ residence permits to the sponsor’s status.',
        sources: ['uk-family', 'uae-family3'],
      },
      {
        title: 'Plan for each person’s activities',
        text: 'Make a separate list of expected activities for each family member, such as school, work or a visit. For Canada, use the current family-member work permit guidance to check which situations can lead to an open permit before planning income from a partner’s job.',
        sources: ['ca-spouse'],
      },
    ],
    preparation: ['Note who is moving, their relationship to the person already in the destination and that person’s status.', 'List work, school and travel plans for each family member separately.', 'Prepare questions about timelines or missing relationship evidence. Keep the actual records in your own files.'],
    questions: [
      { question: 'Can we use one checklist for the whole family?', answer: 'Start with the checklist for the relevant sponsor and route, then check what the authority requests for each other person. Also check whether family members need separate permissions for work or study.' },
      { question: 'What if our plans change after we pick a destination?', answer: 'Update the timeline and intended activities for each person. Ask an authorized professional how a change in relationship, status or travel plans may affect an existing case.' },
    ],
    next: 'Bring the intended destination and a short summary of who plans to move. We can discuss information sources or help organize a checklist you provide.',
    relatedDestinations: ['canada', 'united-kingdom', 'united-arab-emirates', 'united-states'],
  },
  business: {
    reviewed: contentReviewDate,
    description: 'For founders, business owners and investors exploring cross-border activity. Define the business activity first, then research the immigration, corporate and tax questions separately.',
    topics: [
      {
        title: 'Business visits and operating a business',
        text: 'A short business visit and moving to run a business are different projects. For example, U.S. B-1 rules list activities such as consulting with business associates or negotiating a contract. Read the permitted activities before planning hands-on work or ongoing operations.',
        sources: ['us-visit'],
      },
      {
        title: 'Founder routes with formal requirements',
        text: 'The UK Innovator Founder route requires endorsement from an approved body. The business proposal is assessed for characteristics including innovation, viability and scalability. Review the endorsement requirement before budgeting for registration, travel or immigration fees.',
        sources: ['uk-founder'],
      },
      {
        title: 'Self-employment and financial evidence',
        text: 'Germany publishes separate requirements for self-employed workers, including evidence about financing and the planned activity. Read the official process for your activity and seek qualified legal, tax or investment support for the other parts of establishing the business.',
        sources: ['de-business2'],
      },
    ],
    preparation: ['Describe what the business does, its target market and your planned day-to-day duties.', 'Record whether you intend to visit, relocate, expand an existing company or found a new one.', 'Prepare a list of financing, legal and tax questions. Keep financial records out of the booking form.'],
    questions: [
      { question: 'Does buying or registering a business give me immigration status?', answer: 'Treat the corporate transaction and permission to live or work as separate decisions. Ask qualified professionals about immigration, company formation, tax and investment rules for the specific destination.' },
      { question: 'Can I discuss an investor route?', answer: 'Yes, for general information sources and referral discussion. The call is for organizing questions about the route and the intended activity.' },
    ],
    next: 'Bring your target market, role and timeline to an introductory call. We can help you identify which questions belong with an authorized immigration professional or another qualified adviser.',
    relatedDestinations: ['united-states', 'united-kingdom', 'germany'],
  },
  citizenship: {
    reviewed: contentReviewDate,
    description: 'Clarify whether your question is about becoming a citizen, confirming citizenship, obtaining a passport or finding a travel document for your current status.',
    topics: [
      {
        title: 'Acquiring citizenship and proving it',
        text: 'Canada’s citizenship portal has separate instructions for applying to become a citizen and for getting proof of Canadian citizenship. Start with the process that matches the result you need. For a descent or adoption question, gather a family timeline and consult the relevant authority or an authorized professional.',
        sources: ['ca-citizen'],
      },
      {
        title: 'Passports and other travel documents',
        text: 'Canada publishes different processes for applying for a first passport, renewing a passport and applying for certain other travel documents. Read the instructions for where you are applying as well as the document type. Visa and entry requirements for your destination are a separate check.',
        sources: ['ca-passport', 'ca-visit'],
      },
      {
        title: 'Planning around identity records',
        text: 'Build a private list of records already held, the issuing authority, names as shown on each record and any gaps. Use the relevant authority’s checklist to identify questions about evidence. Keep scans and identifying numbers out of public booking tools.',
        sources: ['ca-citizen', 'ca-passport'],
      },
    ],
    preparation: ['Identify the country, document and outcome you need.', 'List the records you hold and where you would have to request replacements or updates.', 'If there is planned travel, record the date and each country along the route.'],
    questions: [
      { question: 'Can a passport renewal resolve a citizenship question?', answer: 'If citizenship itself is uncertain, start by checking the citizenship authority’s proof requirements. The passport office has separate rules for the travel document application.' },
      { question: 'Can I upload passport scans when I book?', answer: 'Keep passports, identity documents and case records out of Setmore. A document inventory is enough to discuss file organization on the call.' },
    ],
    next: 'If you have a checklist, bring it alongside a list of your records for administrative review. For citizenship eligibility questions, use the introductory call to discuss a referral.',
    relatedServices: ['visit', 'family'],
    relatedDestinations: ['canada'],
  },
} satisfies Record<ServiceId, Guide>;
