import type { DestinationId } from './destinations';
import type { Guide } from './guide-types';
import { contentReviewDate } from './sources';

export const destinationGuides = {
  canada: {
    reviewed: contentReviewDate,
    description: 'Compare Canadian visitor, study, work and permanent residence options. Start with your reason for coming to Canada and keep any existing status dates in view.',
    topics: [
      {
        title: 'Visitors, family visits and extensions',
        text: 'Check whether you need a visitor visa or eTA before travel. Parents and grandparents can check the Super Visa requirements if planning a longer family visit. If you are already in Canada and want more time, IRCC has separate instructions for a visitor record and for returning after a trip abroad.',
        sources: ['ca-visit', 'ca-super', 'ca-extend'],
      },
      {
        title: 'Study permits and employment',
        text: 'If you are considering a Canadian school, check its designated learning institution status and the study permit requirements. Post-graduation work has separate eligibility rules. For an employment offer, identify whether an employer-specific or open work permit is relevant and check any employer steps separately.',
        sources: ['ca-study', 'ca-pgwp', 'ca-work'],
      },
      {
        title: 'Permanent residence and joining family',
        text: 'Compare the federal programmes managed through Express Entry with the requirements set by the province or territory you are considering. If your main reason for moving is to join family, use the IRCC sponsorship page for the specific relationship instead of assuming a skilled route applies.',
        sources: ['ca-express', 'ca-pnp', 'ca-family'],
      },
    ],
    preparation: ['Record your goal, intended province and planned dates.', 'List any current Canadian permits and expiry dates. If you have an offer, note the institution or employer and the role or course.', 'Save the specific official checklist you are working from and flag any contradictory dates or instructions you want to ask about.'],
    questions: [
      { question: 'Can I use a visitor record to return to Canada?', answer: 'A visitor record extends a stay inside Canada. Follow IRCC’s separate re-entry instructions if your plans include leaving and returning.' },
      { question: 'Do all Canadian institutions lead to post-graduation work eligibility?', answer: 'IRCC applies separate eligibility requirements to post-graduation work. Check your particular institution and programme before basing your plans on a permit.' },
    ],
    next: 'Bring your province, timeline and the IRCC page you are using. For advice about your eligibility or status, discuss what kind of authorized referral would fit your question.',
    relatedServices: ['visit', 'study', 'work', 'settle', 'family'],
  },
  'united-states': {
    reviewed: contentReviewDate,
    description: 'Start with the activity you plan to do in the United States. A business visit, academic programme, employer-sponsored job and permanent family move have distinct routes.',
    topics: [
      {
        title: 'Temporary visits and business trips',
        text: 'The Department of State describes B-1 for temporary business visits and B-2 for tourism, with combined B-1/B-2 visas also available. Attending meetings and taking up employment are different activities. Check the official permitted-activity list before arranging a trip to work on site.',
        sources: ['us-visit'],
      },
      {
        title: 'Academic and vocational study',
        text: 'The type of U.S. school and course of study determines whether an F or M student visa is relevant. The official student visa page explains school acceptance and the Form I-20 steps. If you are comparing short courses with a degree programme, check which activities the visitor rules permit.',
        sources: ['us-study', 'us-visit'],
      },
      {
        title: 'Employment and family immigration',
        text: 'Most U.S. temporary worker visa categories require an approved petition, usually filed by the prospective employer. Family immigration uses a separate immigrant visa process. The family category can depend on the relationship and whether the sponsor is a U.S. citizen or permanent resident.',
        sources: ['us-work', 'us-family'],
      },
    ],
    preparation: ['Write down your intended activity, planned dates and where you would do it.', 'For study, identify the school and credential. For work, summarize the role and any petition details your employer has shared.', 'For a family move, note the relationship and the U.S. family member’s status, without sending proof documents through booking.'],
    questions: [
      { question: 'Is a business visit the same as permission to work?', answer: 'Review the State Department’s examples of permitted visitor activities. A work assignment may require a different visa category or authorization.' },
      { question: 'Who can advise on a U.S. employer petition?', answer: 'Consult a professional authorized for U.S. immigration matters about eligibility, petition preparation and representation. Great Lakes can discuss what to ask during that referral conversation.' },
    ],
    next: 'Use an introductory call to organize your U.S. visit, school, employer or family questions by topic before seeking case-specific advice.',
    relatedServices: ['visit', 'study', 'work', 'family', 'business'],
  },
  'united-kingdom': {
    reviewed: contentReviewDate,
    description: 'Compare a UK visit, study at a sponsored institution, employment with an approved employer or a move to join family.',
    topics: [
      {
        title: 'Standard Visitor activities',
        text: 'The UK Standard Visitor rules describe permitted activities such as tourism, some business activities and certain short courses. Use the GOV.UK page to check whether your nationality and itinerary require a visa or electronic travel authorisation and whether your planned activities fit.',
        sources: ['uk-visit'],
      },
      {
        title: 'Student and Skilled Worker visas',
        text: 'The Student route calls for a course from a licensed student sponsor and evidence of support. A Skilled Worker visa is tied to an eligible role and approved employer. The employer’s certificate of sponsorship is part of that route. Check the exact course or occupation rather than relying on the sponsor’s name alone.',
        sources: ['uk-study', 'uk-work'],
      },
      {
        title: 'Joining family or founding a business',
        text: 'GOV.UK distinguishes family visas from dependent routes for some temporary work or study visa holders. For founders, the Innovator Founder visa has a separate business endorsement requirement. Check the sponsor’s status or the endorsing body as applicable before signing commitments.',
        sources: ['uk-family', 'uk-founder'],
      },
    ],
    preparation: ['Gather the school or employer name, intended dates and any sponsorship details you already have.', 'For a family move, note whether the person in the UK is permanently settled or on a named visa route.', 'If you plan to launch a business, outline your role and the endorsement questions you want to resolve.'],
    questions: [
      { question: 'Can I take a job during a Standard Visitor stay?', answer: 'Check the published permitted-activities list. If the main purpose of your trip is employment, use GOV.UK to research the appropriate work route.' },
      { question: 'Can my partner come on a family visa if I am studying?', answer: 'Use the guidance for dependants under your exact study route. The family visa hub distinguishes the routes used to join people in the UK temporarily.' },
    ],
    next: 'Bring the GOV.UK page and any sponsorship details you have. We can discuss general information and how to prepare for referral if you need advice on switching or sponsorship.',
    relatedServices: ['visit', 'study', 'work', 'family', 'business'],
  },
  'united-arab-emirates': {
    reviewed: contentReviewDate,
    description: 'Plan a UAE visit, an employment move or family residence, including Dubai. Identify the emirate, the purpose of the stay and who would sponsor it.',
    topics: [
      {
        title: 'Short visits and longer residence',
        text: 'The UAE Government portal groups visit visas and residence visas separately. Confirm the entry option and its conditions for your passport and itinerary. If you plan to live in the UAE, start from the residence categories and check which authority handles the emirate you are moving to.',
        sources: ['uae-visit2', 'uae-reside', 'uae-dubai'],
      },
      {
        title: 'Employment and Green Visa categories',
        text: 'For a standard work visa, the UAE Government portal directs the employer to apply. It also describes Green Visa routes for qualifying skilled workers, freelancers and self-employed people. Check which category fits the proposed activity and who would be responsible for each step before you plan a start date.',
        sources: ['uae-work'],
      },
      {
        title: 'Sponsoring family members in the UAE',
        text: 'Eligible UAE residents can sponsor family members subject to conditions such as the sponsor’s income and relevant medical checks. The portal explains how a family member’s residence permit is linked to the sponsor’s. Confirm what happens if the primary permit changes before planning a family move.',
        sources: ['uae-family3'],
      },
    ],
    preparation: ['Identify the emirate. For Dubai, compare the relevant GDRFA service with the UAE Government overview.', 'Note the purpose of travel, intended duration and prospective employer or family sponsor.', 'List destinations within the UAE and any family members travelling later, so you can compare their timing separately.'],
    questions: [
      { question: 'Do I start at the same office for Dubai as other emirates?', answer: 'Use the UAE government guidance for the transaction and check GDRFA Dubai’s service directory for Dubai-specific procedures.' },
      { question: 'Can my family move as soon as I receive a work offer?', answer: 'A job offer, work permission and family residence have different requirements. Check the sponsor’s status and make travel plans against the rules for each person.' },
    ],
    next: 'Bring your emirate, proposed activity and sponsor details to a general-information call. A qualified local professional should address individual work and residence eligibility.',
    relatedServices: ['visit', 'work', 'family', 'business'],
  },
  germany: {
    reviewed: contentReviewDate,
    description: 'Research study, qualified employment and self-employment in Germany. Keep the entry visa and the residence permission for your intended activity in view.',
    topics: [
      {
        title: 'University study and practical training',
        text: 'The EU Immigration Portal’s Germany guide for non-EU students describes admission, financial resources and the residence permission for study. It has a separate trainee section. Check how your host institution describes your activity before choosing a checklist, particularly for a placement that combines study and practical work.',
        sources: ['de-study2', 'de-training2'],
      },
      {
        title: 'Qualified employment and the EU Blue Card',
        text: 'Germany’s EU Blue Card guidance explains the job offer or contract, qualifications and applicable salary threshold. Read the requirements for your occupation and check whether formal recognition or professional licensing is relevant before deciding which official pathway to research.',
        sources: ['de-blue2'],
      },
      {
        title: 'Running your own business',
        text: 'The EU Immigration Portal describes a separate German residence permission for self-employment, including evidence of financing and documents about the planned activity. Research any local business registration, professional licensing and tax obligations separately.',
        sources: ['de-business2'],
      },
    ],
    preparation: ['Note your passport nationality and planned city or region.', 'List the employer, course or self-employed activity and its expected start date.', 'Identify the evidence you already hold for qualifications, admission, a job offer or financing. Keep those records private.'],
    questions: [
      { question: 'Can I rely on a job offer alone for an EU Blue Card?', answer: 'Read the rules for qualifications, the proposed job and its salary. If recognition or a change of status is involved, seek an authorized local professional for your circumstances.' },
      { question: 'Are the visa and residence permit the same step?', answer: 'The official guidance for study and self-employment explains when to consider entry permission and when to deal with the local residence authority. Check the sequence for your route and nationality.' },
    ],
    next: 'Bring the job, course or business plan you are researching and the official Germany checklist you have found.',
    relatedServices: ['study', 'work', 'business'],
  },
  australia: {
    reviewed: contentReviewDate,
    description: 'Find the Australian visa category that matches your trip, course or work plan. Compare the subclass and stream instead of relying on the general visa name.',
    topics: [
      {
        title: 'Visits and short stays',
        text: 'Tourism Australia describes several visitor options, including the Electronic Travel Authority (ETA), eVisitor and Visitor visa options. Passport eligibility differs. Check the purpose and activities allowed by the relevant visa before planning a visit or trying to combine a holiday with work.',
        sources: ['au-tourism'],
      },
      {
        title: 'Confirmation of enrolment and student visas',
        text: 'Study Australia explains the move from an education provider’s offer to a Confirmation of Enrolment for the Student visa application. Its guide also covers supporting evidence and health cover. Check the fees and conditions attached to the actual course before relying on the offer.',
        sources: ['au-study2'],
      },
      {
        title: 'Employer and points-based pathways',
        text: 'Home Affairs lists the Skills in Demand visa as subclass 482. If a proposed employer is discussing sponsorship, confirm the visa subclass and stream. SkillSelect separately describes an expression of interest and invitation process for points-based skilled subclasses such as 189. Submitting an expression of interest is a step before any invited visa application.',
        sources: ['au-work', 'au-skilled2'],
      },
    ],
    preparation: ['Write down the visa subclass or stream you are looking at and why.', 'For study, note the school, proposed course and expected enrolment dates.', 'For skilled migration, keep a list of your qualifications, work history and any skills assessment or language evidence you already have.'],
    questions: [
      { question: 'Is a SkillSelect expression of interest a visa application?', answer: 'SkillSelect describes the expression of interest as a step before invitation. Follow the Home Affairs instructions for any subsequent application.' },
      { question: 'What if I have both an employer offer and skilled migration questions?', answer: 'Write down the subclass the employer mentioned and the points-based route you are researching. An authorized professional can assess them separately.' },
    ],
    next: 'Bring the subclass, course or job you are comparing. A phone appointment can help you organize questions and discuss referral needs.',
    relatedServices: ['visit', 'study', 'work', 'settle'],
  },
  'new-zealand': {
    reviewed: contentReviewDate,
    description: 'Separate a visit, school enrolment, employer-supported work and skilled residence in New Zealand. Each decision has a different starting point.',
    topics: [
      {
        title: 'Visitor Visa and NZeTA',
        text: 'Immigration New Zealand distinguishes travellers who need a Visitor Visa from those who may need a New Zealand Electronic Travel Authority (NZeTA). Its Visitor Visa guidance describes limits on work and study. Check the rules for your passport and intended activities, including whether you plan to return on the same trip.',
        sources: ['nz-visit'],
      },
      {
        title: 'Enrolment and post-study plans',
        text: 'The Fee Paying Student Visa requires an offer of place from an approved education provider. Immigration New Zealand lists a separate Post Study Work Visa with qualification-dependent conditions. If post-study work matters to you, check the relevant qualification and work conditions before committing to the course.',
        sources: ['nz-study', 'nz-poststudy'],
      },
      {
        title: 'Accredited employers and skilled residence',
        text: 'The Accredited Employer Work Visa starts from a qualifying offer from an accredited employer, which sends the link to the application. Skilled Migrant Category residence uses an expression of interest and invitation process with separate eligibility rules. Keep work visa conditions and residence plans on separate timelines.',
        sources: ['nz-work', 'nz-skilled'],
      },
    ],
    preparation: ['Identify the passport and dates you intend to travel on.', 'For study, note your provider, course and intended qualification. For work, identify the employer and proposed location.', 'Bring a timeline of existing visa conditions, post-study plans or questions about changing jobs.'],
    questions: [
      { question: 'Does an Accredited Employer Work Visa give me residence?', answer: 'Read the separate Skilled Migrant Category or other residence criteria. Plan your temporary permission and any residence inquiry independently.' },
      { question: 'Can I use any qualification for a Post Study Work Visa?', answer: 'Immigration New Zealand sets qualification and study requirements. Look up the exact qualification first and ask an authorized professional if you need an eligibility assessment.' },
    ],
    next: 'Bring your New Zealand visa category, course or role to the introductory call. The questions can guide a referral or help you prepare an inventory for document review.',
    relatedServices: ['visit', 'study', 'work', 'settle'],
  },
} satisfies Record<DestinationId, Guide>;
