export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface BiohazardService {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  metaDescription: string;
  imageSlot: string;
  imageAlt: string;
  heroPromise: string;
  overviewParagraphs: string[];
  covers: string[];
  process: ServiceProcessStep[];
  whenToCall: string[];
  discretionNote: string;
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export interface AdditionalCapability {
  slug: string;
  title: string;
  summary: string;
  iicrcArea: string;
}

export const ADDITIONAL_IICRC_CAPABILITIES: AdditionalCapability[] = [
  {
    slug: 'water-damage-restoration',
    title: 'Water Damage Restoration',
    summary:
      'Emergency water extraction, moisture mapping, dehumidification, and structural recovery for burst pipes, flooding, and leaks.',
    iicrcArea: 'Water Damage Restoration',
  },
  {
    slug: 'fire-smoke-damage-restoration',
    title: 'Fire & Smoke Damage Restoration',
    summary:
      'Soot removal, char stabilization, structural cleaning, and smoke odor elimination after residential or commercial fires.',
    iicrcArea: 'Fire & Smoke Damage Restoration',
  },
  {
    slug: 'odor-control',
    title: 'Odor Control',
    summary:
      'Source-level odor neutralization targeting persistent biological, smoke, pet, or chemical odors rather than masking them.',
    iicrcArea: 'Odor Control',
  },
  {
    slug: 'structural-commercial-drying',
    title: 'Structural & Commercial Drying',
    summary:
      'High-capacity air movement and desiccant drying systems engineered for multi-room properties and large commercial facilities.',
    iicrcArea: 'Applied Structural Drying & Commercial Drying',
  },
  {
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    summary:
      'Deep extraction and restorative textile care following water intrusion, heavy wear, or property turnover.',
    iicrcArea: 'Carpet Cleaning',
  },
];

export const BIOHAZARD_SERVICES: BiohazardService[] = [
  {
    slug: 'crime-scene-cleanup',
    title: 'Crime Scene Cleanup',
    shortTitle: 'Crime Scene',
    tagline: 'Discreet, compassionate, IICRC-compliant trauma and crime scene remediation.',
    metaDescription:
      '24/7 IICRC-certified crime scene cleanup and trauma remediation. Discreet, compassionate service for families, landlords, and businesses.',
    imageSlot: 'service-crime-scene',
    imageAlt: 'Technician in protective gear preparing a clean, contained remediation workspace',
    heroPromise:
      'When law enforcement clears a scene, families and property owners should never be left to face the aftermath alone. Our IICRC-certified specialists handle every step with quiet professionalism and care.',
    overviewParagraphs: [
      'A traumatic event inside a home, vehicle, or commercial property leaves behind both emotional weight and serious biological hazards. Bloodborne pathogens and contaminated porous materials require specialized containment and hospital-grade disinfection that standard janitorial crews are not equipped to perform.',
      '360 Brokers LLC responds 24/7 to restore affected spaces safely and discreetly. Our technicians follow IICRC Trauma & Crime Scene standards to isolate the work zone, remove affected materials, sanitize structural surfaces, and verify that the property is safe for occupancy.',
      'Throughout the process, we communicate clearly with families, estate representatives, property managers, and businesses—never rushing you, never judging, and always respecting the privacy of everyone involved.',
    ],
    covers: [
      'Full containment of affected rooms or zones to prevent cross-contamination',
      'Safe removal and compliant disposal of biohazardous materials and affected furnishings',
      'Deep cleaning and EPA-registered disinfection of flooring, walls, and structural surfaces',
      'Fingerprint dust, tear gas, or investigative residue cleanup where applicable',
      'Source-level odor neutralization and final clearance verification',
      'Clear photo and scope documentation to assist with property insurance claims',
    ],
    process: [
      {
        title: 'Immediate 24/7 Dispatch',
        description:
          'Call our emergency line any hour. We gather essential details, coordinate around scene release, and confirm an honest arrival window.',
      },
      {
        title: 'On-Site Assessment & Containment',
        description:
          'Technicians arrive discreetly, inspect affected surfaces and subfloors, and establish negative-air or physical barriers.',
      },
      {
        title: 'Hazard Removal & Disposal',
        description:
          'Contaminated porous materials are carefully removed, sealed, and routed through regulated medical waste channels.',
      },
      {
        title: 'Sanitization & Odor Control',
        description:
          'Remaining structural surfaces undergo multi-stage cleaning, EPA-registered disinfection, and targeted odor neutralization.',
      },
      {
        title: 'Final Walkthrough & Documentation',
        description:
          'We verify surface cleanliness and provide organized documentation for your records or insurance carrier.',
      },
    ],
    whenToCall: [
      'Immediately after law enforcement or emergency responders release the property',
      'Before family members, tenants, or employees re-enter the affected area',
      'When blood, bodily fluids, or investigative residues have contacted flooring, drywall, or vehicles',
      'When you need discreet coordination across residential, multi-family, or commercial sites',
    ],
    discretionNote:
      'We understand how overwhelming these moments are. Our team arrives quietly, speaks respectfully, and handles every detail so you can focus on the people who matter most.',
    faqs: [
      {
        question: 'Can you arrive before law enforcement finishes on site?',
        answer:
          'We cannot enter an active scene until authorities release it, but you can call us right away so our team is ready to mobilize the moment clearance is granted.',
      },
      {
        question: 'Will neighbors or tenants know what happened?',
        answer:
          'We prioritize discreet arrivals, controlled work zones, and quiet communication to protect your privacy at every step.',
      },
      {
        question: 'Does property insurance typically cover crime scene cleanup?',
        answer:
          'Many homeowner and commercial policies cover sudden trauma remediation, though terms vary by carrier. We provide clear documentation to support your claim.',
      },
    ],
    relatedSlugs: ['blood-bodily-fluid-cleanup', 'unattended-death-cleanup', 'hazardous-waste-removal'],
  },
  {
    slug: 'blood-bodily-fluid-cleanup',
    title: 'Blood & Bodily Fluid Cleanup',
    shortTitle: 'Blood & Bodily Fluid',
    tagline: 'Safe biological hazard removal, sanitization, and verified disinfection.',
    metaDescription:
      'Certified blood and bodily fluid cleanup 24/7. Safe pathogen remediation, structural sanitization, and compliant waste disposal.',
    imageSlot: 'service-blood-fluid',
    imageAlt: 'Clean, restored residential hallway after professional sanitization',
    heroPromise:
      'Accidents, medical emergencies, and workplace incidents require far more than surface wiping. We remove biological hazards thoroughly and restore safe, sanitary conditions.',
    overviewParagraphs: [
      'Blood and bodily fluids can carry bloodborne pathogens such as Hepatitis B, Hepatitis C, and HIV, even after surfaces appear dry. In addition, fluids quickly seep beneath baseboards, carpet padding, tile grout, and subflooring where household cleaners cannot reach.',
      'Our IICRC-certified technicians use personal protective equipment, ATP/visual inspection practices, and EPA-registered broad-spectrum disinfectants to eliminate biological risks completely. Whether the incident occurred in a private residence, hotel, retail store, or industrial facility, we restore the space to a clean, safe standard.',
    ],
    covers: [
      'Containment and isolation of the affected room, hallway, or workstation',
      'Subsurface inspection of carpet padding, baseboards, seams, and subflooring',
      'Removal and compliant biohazard disposal of unsalvageable porous items',
      'Hospital-grade disinfection of hard surfaces, fixtures, and structural framing',
      'Odor neutralization and verification prior to re-occupancy',
    ],
    process: [
      {
        title: '24/7 Intake & Dispatch',
        description:
          'Speak directly with our response team to describe the location and urgency.',
      },
      {
        title: 'Containment & PPE Setup',
        description:
          'We secure the area to keep household members, guests, or staff completely protected.',
      },
      {
        title: 'Extraction & Material Removal',
        description:
          'Biological fluids and compromised porous materials are safely removed and packaged.',
      },
      {
        title: 'Multi-Stage Disinfection',
        description:
          'Surfaces are cleaned, treated with EPA-registered disinfectants, and allowed proper dwell time.',
      },
      {
        title: 'Verification & Handover',
        description:
          'We confirm the space is dry, odor-free, and ready for safe use.',
      },
    ],
    whenToCall: [
      'Following a severe injury, medical emergency, or workplace accident',
      'When fluids have reached carpet, upholstery, drywall, or subflooring',
      'Whenever staff or family members should not be exposed to potential bloodborne pathogens',
    ],
    discretionNote:
      'Medical emergencies and accidents are stressful enough. We work calmly, quietly, and respectfully around your family or business operations.',
    faqs: [
      {
        question: 'Why isn’t bleach or a standard carpet cleaner enough?',
        answer:
          'Bleach does not penetrate porous materials effectively and can damage finishes without eliminating pathogens trapped beneath flooring or baseboards.',
      },
      {
        question: 'Can you clean a single room without disrupting the rest of a building?',
        answer:
          'Yes. We isolate the affected zone using containment barriers so the rest of your home or workplace stays protected.',
      },
      {
        question: 'How soon can the area be used again?',
        answer:
          'Once disinfection dwell times, drying, and final checks are complete, we let you know immediately when the space is safe to re-enter.',
      },
    ],
    relatedSlugs: ['crime-scene-cleanup', 'commercial-biohazard-cleaning', 'infectious-disease-decontamination'],
  },
  {
    slug: 'unattended-death-cleanup',
    title: 'Unattended Death Cleanup',
    shortTitle: 'Unattended Death',
    tagline: 'Decomposition remediation, structural decontamination, and odor neutralization.',
    metaDescription:
      'Compassionate, IICRC-certified unattended death cleanup. Discreet structural decontamination, odor removal, and property restoration.',
    imageSlot: 'service-unattended-death',
    imageAlt: 'Calm, freshly restored living space with natural light',
    heroPromise:
      'Discovering an unattended passing is devastating. We lift the burden of remediation off your shoulders with quiet compassion, thorough structural care, and total discretion.',
    overviewParagraphs: [
      'When a passing goes undiscovered for days or longer, biological decomposition can affect flooring, subfloors, drywall, HVAC pathways, and indoor air quality. These environments pose serious health risks and require specialized remediation beyond standard cleaning.',
      '360 Brokers LLC approaches unattended death cleanup with deep respect for the deceased and their loved ones. Our IICRC-certified technicians carefully remove affected materials, decontaminate structural framing, neutralize persistent odors at the molecular level, and return the property to a clean, dignified condition.',
    ],
    covers: [
      'Respectful handling of personal keepsakes and identifiable non-affected belongings',
      'Controlled removal of contaminated flooring, subflooring, drywall, or furnishings',
      'Deep structural decontamination and antimicrobial treatment',
      'Targeted odor neutralization across affected rooms and air pathways',
      'Regulated biohazardous waste packaging and compliant disposal',
    ],
    process: [
      {
        title: 'Compassionate Consultation',
        description:
          'We listen carefully to family members, estate executors, or property managers and coordinate timing.',
      },
      {
        title: 'Scene Assessment & Containment',
        description:
          'Our team evaluates structural penetration and isolates the affected zone.',
      },
      {
        title: 'Selective Removal & Decontamination',
        description:
          'Compromised materials are removed while salvageable personal items are set aside respectfully.',
      },
      {
        title: 'Odor Neutralization & Air Scrubbing',
        description:
          'HEPA filtration and odor-neutralizing treatments eliminate lingering odors rather than covering them.',
      },
      {
        title: 'Final Inspection',
        description:
          'We walk through the restored space and provide documentation for estate or insurance needs.',
      },
    ],
    whenToCall: [
      'Immediately after the coroner or local authorities complete their release',
      'Before family members enter to sort personal belongings',
      'When property managers or estate attorneys need a safe, documented restoration',
    ],
    discretionNote:
      'We treat every home with quiet dignity. If there are specific keepsakes, photographs, or documents you hope to preserve, tell us—we will look out for them carefully.',
    faqs: [
      {
        question: 'Can personal belongings in unaffected rooms be saved?',
        answer:
          'Yes. We isolate the affected area and work with you to identify keepsakes, documents, and unaffected items that can be safely preserved.',
      },
      {
        question: 'Will the odor come back after cleanup?',
        answer:
          'No, when properly remediated. Because we remove affected porous materials and treat structural surfaces directly, odors are eliminated at the source.',
      },
      {
        question: 'Do you work with out-of-state families or estate executors?',
        answer:
          'Yes. We regularly coordinate remotely by phone, photo updates, and clear documentation for families who live out of state.',
      },
    ],
    relatedSlugs: ['crime-scene-cleanup', 'hoarding-cleanup', 'drywall-cleaning'],
  },
  {
    slug: 'hoarding-cleanup',
    title: 'Hoarding Cleanup',
    shortTitle: 'Hoarding Cleanup',
    tagline: 'Large-scale clutter removal, deep sanitization, sorting assistance, and property restoration—without judgment.',
    metaDescription:
      'Respectful, non-judgmental hoarding cleanup and property restoration. Clutter sorting, biohazard sanitization, and deep cleaning.',
    imageSlot: 'service-hoarding',
    imageAlt: 'Organized, bright residential room after clutter removal and deep cleaning',
    heroPromise:
      'Hoarding situations are deeply personal and often overwhelming. We partner with individuals, families, and property managers patiently and without judgment to restore a safe, livable home.',
    overviewParagraphs: [
      'Severe clutter can block exits, overload flooring, conceal moisture or pest damage, and create serious sanitation hazards such as mold, animal waste, or spoiled food. Clearing a property safely requires both physical capacity and genuine empathy.',
      'At 360 Brokers LLC, our hoarding cleanup teams work at a pace that respects the homeowner or family. We help separate valuables, family keepsakes, and important paperwork from true debris, address hidden biohazards, sanitize surfaces, and restore functional living spaces.',
    ],
    covers: [
      'Patient, room-by-room sorting for keepsakes, documents, medications, and valuables',
      'Responsible hauling, recycling, donation coordination, and debris removal',
      'Remediation of hidden biohazards, animal waste, mold, or moisture damage',
      'Deep kitchen, bath, flooring, and wall cleaning plus odor neutralization',
      'Support for homeowners, families, social workers, and landlords',
    ],
    process: [
      {
        title: 'Respectful Walkthrough',
        description:
          'We assess safety hazards, access routes, and your priorities for keepsakes and timelines.',
      },
      {
        title: 'Structured Sorting Plan',
        description:
          'Together we establish clear categories: keep, donate, recycle, and discard.',
      },
      {
        title: 'Clearing & Biohazard Remediation',
        description:
          'Debris is removed methodically while any biological or microbial hazards are contained and treated.',
      },
      {
        title: 'Deep Sanitization & Restoration',
        description:
          'Surfaces, fixtures, and air quality are thoroughly cleaned and refreshed.',
      },
      {
        title: 'Final Review',
        description:
          'We ensure walkways, exits, and living areas are safe, clean, and ready for daily life or inspection.',
      },
    ],
    whenToCall: [
      'When clutter creates fire, trip, or sanitation hazards inside a residence',
      'Before a municipal code inspection, lease turnover, or estate sale',
      'When a loved one is ready for supportive, non-judgmental help',
    ],
    discretionNote:
      'Zero judgment, ever. Our crew treats your home and belongings with patience and respect from the first conversation to the final sweep.',
    faqs: [
      {
        question: 'Does the homeowner need to be present the whole time?',
        answer:
          'That is completely up to you. Some clients prefer to participate in sorting decisions, while others prefer to review a curated set of keepsakes afterward.',
      },
      {
        question: 'What if you find mold, rodent waste, or water damage under clutter?',
        answer:
          'Because we are IICRC-certified in microbial, water, and biohazard remediation, we can address hidden hazards safely as part of the restoration.',
      },
      {
        question: 'Can you help meet a landlord or city compliance deadline?',
        answer:
          'Yes. Let us know your timeline during your quote request so we can schedule an appropriately sized crew.',
      },
    ],
    relatedSlugs: ['unattended-death-cleanup', 'sewage-contamination-cleanup', 'hazardous-waste-removal'],
  },
  {
    slug: 'sewage-contamination-cleanup',
    title: 'Sewage & Contamination Cleanup',
    shortTitle: 'Sewage Cleanup',
    tagline: 'Category 3 black-water extraction, microbial remediation, and structural drying.',
    metaDescription:
      '24/7 IICRC-certified sewage backup and Category 3 water cleanup. Extraction, antimicrobial treatment, and structural drying.',
    imageSlot: 'service-sewage',
    imageAlt: 'Commercial-grade drying and dehumidification equipment in a clean space',
    heroPromise:
      'Sewage backups and Category 3 black water carry severe bacteria, viruses, and parasites. Fast, certified extraction and structural drying protect both health and building integrity.',
    overviewParagraphs: [
      'A sewer line backup, septic overflow, or contaminated floodwater event is classified as Category 3 ("black water") by IICRC standards. Simply pumping out standing water leaves behind harmful pathogens and trapped moisture inside drywall, insulation, and framing.',
      '360 Brokers LLC brings IICRC certifications in Water Damage Restoration, Applied Microbial Remediation, and Applied Structural Drying. We extract contaminated water rapidly, remove compromised porous materials, apply antimicrobial treatments, and dry the structure thoroughly to prevent secondary mold growth.',
    ],
    covers: [
      'Rapid Category 3 black-water extraction from basements, crawlspaces, and commercial floors',
      'Safe removal of saturated carpet padding, drywall, and insulation',
      'EPA-registered antimicrobial treatment of framing and hard surfaces',
      'Calibrated structural drying and dehumidification with moisture monitoring',
      'Sewage odor neutralization and post-remediation surface verification',
    ],
    process: [
      {
        title: 'Emergency Extraction',
        description:
          'We dispatch 24/7 to stop water spread and extract standing sewage safely.',
      },
      {
        title: 'Moisture Mapping & Containment',
        description:
          'Meters and thermal checks locate hidden moisture behind walls and under flooring.',
      },
      {
        title: 'Controlled Removal & Sanitization',
        description:
          'Unsalvageable porous materials are removed and structural surfaces are disinfected.',
      },
      {
        title: 'Structural Drying',
        description:
          'Commercial dehumidifiers and air movers return framing and subfloors to safe moisture targets.',
      },
      {
        title: 'Clearance Check',
        description:
          'Final moisture readings confirm the building is dry, sanitized, and ready for rebuild.',
      },
    ],
    whenToCall: [
      'Immediately upon discovering a toilet, drain, or main sewer backup',
      'After storm surge or floodwater enters a home or commercial building',
      'When foul sewage odors or damp drywall appear near plumbing lines',
    ],
    discretionNote:
      'Sewage emergencies escalate fast. Calling early helps limit structural damage, protect indoor air quality, and reduce disruption.',
    faqs: [
      {
        question: 'Can carpet be saved after a sewage backup?',
        answer:
          'Under IICRC standards, porous materials like carpet and padding exposed to Category 3 sewage typically must be removed and replaced for health safety.',
      },
      {
        question: 'How do you prevent mold after sewage cleanup?',
        answer:
          'We combine antimicrobial treatment with monitored structural drying so moisture levels drop before mold can colonize.',
      },
      {
        question: 'Do you handle commercial restrooms and multi-unit buildings?',
        answer:
          'Yes. We have commercial drying and containment capacity for offices, retail, restaurants, and apartment buildings.',
      },
    ],
    relatedSlugs: ['infectious-disease-decontamination', 'commercial-biohazard-cleaning', 'drywall-cleaning'],
  },
  {
    slug: 'infectious-disease-decontamination',
    title: 'Infectious Disease Decontamination',
    shortTitle: 'Infectious Disease',
    tagline: 'Pathogen, viral, and bacterial disinfection for residential and commercial sites.',
    metaDescription:
      'Thorough infectious disease decontamination for homes, offices, schools, and facilities. EPA-registered disinfectants and strict protocols.',
    imageSlot: 'service-infectious-disease',
    imageAlt: 'Clean modern office interior sanitized to high hygiene standards',
    heroPromise:
      'When viral, bacterial, or contagious outbreaks affect a workplace, school, or home, surface-level wiping isn’t enough. We deliver methodical, verifiable pathogen decontamination.',
    overviewParagraphs: [
      'Outbreaks of contagious illnesses—including norovirus, influenza, MRSA, C. diff, and other pathogens—can spread rapidly across shared touchpoints, restrooms, breakrooms, and ventilation zones. Standard cleaning crews often lack the dwell-time discipline and EPA-registered formulations needed to break transmission chains.',
      'Our technicians follow structured protocols using hospital-grade disinfectants, targeted electrostatic or fogging application where appropriate, and detailed high-touchpoint wiping to help facilities reopen with confidence.',
    ],
    covers: [
      'High-touchpoint disinfection (door hardware, railings, desks, switches, shared equipment)',
      'EPA-registered broad-spectrum viral and bacterial surface treatments',
      'Restroom, kitchen, locker room, and common-area deep sanitization',
      'After-hours or rapid-turnaround commercial scheduling to minimize downtime',
      'Service completion summary for facility managers and stakeholders',
    ],
    process: [
      {
        title: 'Exposure & Facility Review',
        description:
          'We review the affected zones, pathogen concerns, and your operational schedule.',
      },
      {
        title: 'Zone Isolation',
        description:
          'Work areas are secured so non-essential personnel stay clear during treatment.',
      },
      {
        title: 'Pre-Cleaning & Disinfection',
        description:
          'Organic soil is removed first, followed by EPA-registered disinfectant application with full dwell time.',
      },
      {
        title: 'High-Touch & Air Support',
        description:
          'Every shared surface is detailed and HEPA air scrubbing is deployed as needed.',
      },
      {
        title: 'Re-Entry Confirmation',
        description:
          'We confirm safe re-entry timing and provide a written summary of work performed.',
      },
    ],
    whenToCall: [
      'After a confirmed contagious illness or outbreak at a workplace, school, or facility',
      'When a residential property needs thorough pathogen decontamination before move-in',
      'For proactive deep sanitization in healthcare-adjacent, hospitality, or senior-living spaces',
    ],
    discretionNote:
      'We work quietly—including evenings and weekends—so your staff, customers, or residents stay protected without unnecessary alarm.',
    faqs: [
      {
        question: 'Are your disinfectants safe for office electronics and furniture?',
        answer:
          'We select surface-appropriate EPA-registered products and apply them carefully around sensitive equipment and finishes.',
      },
      {
        question: 'Can you schedule decontamination outside business hours?',
        answer:
          'Yes. We offer 24/7 scheduling, including overnight and weekend service for commercial properties.',
      },
      {
        question: 'Do you provide documentation after facility disinfection?',
        answer:
          'Yes, we provide a clear summary of the areas treated and protocols completed.',
      },
    ],
    relatedSlugs: ['commercial-biohazard-cleaning', 'blood-bodily-fluid-cleanup', 'sewage-contamination-cleanup'],
  },
  {
    slug: 'hazardous-waste-removal',
    title: 'Hazardous Waste Removal',
    shortTitle: 'Hazardous Waste',
    tagline: 'Compliant containment, transport, and disposal of regulated biohazardous and hazardous materials.',
    metaDescription:
      'Safe, compliant hazardous and biohazardous waste removal. Proper packaging, manifest tracking, and regulated disposal.',
    imageSlot: 'service-hazardous-waste',
    imageAlt: 'Regulated containment and safety equipment prepared for compliant transport',
    heroPromise:
      'Regulated biohazardous and hazardous materials cannot go into regular trash or dumpsters. We handle containment, packaging, and compliant disposal from start to finish.',
    overviewParagraphs: [
      'Improper disposal of medical waste, sharps, blood-soaked materials, or contaminated building debris exposes property owners to legal liability and puts sanitation workers at risk. Strict federal, state, and local rules govern how these materials are packaged, labeled, transported, and destroyed.',
      '360 Brokers LLC manages compliant hazardous and biohazardous waste removal for residential properties, clinics, commercial buildings, and industrial sites—ensuring every step meets regulatory standards.',
    ],
    covers: [
      'Segregation and DOT/OSHA-compliant packaging of biohazardous materials',
      'Sharps, medical-related waste, and contaminated textile or building material removal',
      'Clear chain-of-custody documentation and disposal manifests',
      'Site surface wipe-down and sanitization after waste extraction',
      'One-time emergency pickups or project-based remediation support',
    ],
    process: [
      {
        title: 'Material Identification',
        description:
          'We identify the type and volume of regulated waste on site.',
      },
      {
        title: 'Containment & Packaging',
        description:
          'Materials are double-bagged, placed in approved rigid containers, and properly labeled.',
      },
      {
        title: 'Compliant Transport',
        description:
          'Packaged waste is routed through authorized disposal channels with full tracking.',
      },
      {
        title: 'Area Sanitization',
        description:
          'Surrounding floors and storage areas are disinfected before we depart.',
      },
    ],
    whenToCall: [
      'When you discover abandoned sharps, medical waste, or biohazard-soaked items',
      'During estate cleanouts, foreclosures, or commercial property turnovers',
      'Whenever regulated waste must be removed legally and documented properly',
    ],
    discretionNote:
      'You never have to guess what is legal to discard. Our team handles sorting, packaging, and documentation safely.',
    faqs: [
      {
        question: 'Can you remove both the waste and sanitize the room?',
        answer:
          'Yes. We always inspect and disinfect the surrounding area after regulated waste is removed.',
      },
      {
        question: 'Do you provide disposal documentation?',
        answer:
          'Yes. When regulated waste manifests apply, we provide documentation for your compliance records.',
      },
      {
        question: 'What if we aren’t sure whether an item is hazardous?',
        answer:
          'Call us or send a description through our quote form—do not handle questionable materials yourself.',
      },
    ],
    relatedSlugs: ['commercial-biohazard-cleaning', 'hoarding-cleanup', 'crime-scene-cleanup'],
  },
  {
    slug: 'commercial-biohazard-cleaning',
    title: 'Commercial Biohazard Cleaning',
    shortTitle: 'Commercial Biohazard',
    tagline: 'Rapid-response biohazard and industrial remediation for offices, facilities, and commercial properties.',
    metaDescription:
      '24/7 commercial biohazard cleaning for offices, warehouses, retail, and multi-family properties. Fast, compliant, discreet.',
    imageSlot: 'service-commercial-biohazard',
    imageAlt: 'Modern commercial building exterior representing corporate facility services',
    heroPromise:
      'Workplace incidents, tenant emergencies, and facility contamination demand fast, compliant action. We minimize operational downtime while protecting employees, customers, and property value.',
    overviewParagraphs: [
      'Commercial property managers, safety directors, and business owners face strict obligations when a biohazard event occurs on site. Employees must not be asked to clean blood, sewage, or hazardous spills without specialized training and OSHA-compliant protection.',
      '360 Brokers LLC delivers 24/7 commercial biohazard cleaning across offices, retail stores, warehouses, hospitality venues, healthcare-adjacent facilities, and multi-unit housing. With IICRC certifications in trauma, microbial, water, fire, and commercial drying, we restore your facility quickly and document every step.',
    ],
    covers: [
      '24/7 emergency response for workplace accidents, tenant incidents, and facility spills',
      'OSHA-mindful containment, PPE protocols, and regulated waste disposal',
      'After-hours and weekend scheduling to keep business disruption minimal',
      'Multi-room commercial drying, odor control, and surface restoration',
      'Structured reporting for risk management, corporate compliance, and insurance',
    ],
    process: [
      {
        title: 'Priority Commercial Dispatch',
        description:
          'Direct coordination with your facility manager, security team, or property director.',
      },
      {
        title: 'Hazard Isolation',
        description:
          'We cordon off affected zones cleanly so adjacent operations remain safe.',
      },
      {
        title: 'Remediation & Waste Disposal',
        description:
          'Biohazards are removed, surfaces are disinfected, and regulated waste is disposed of properly.',
      },
      {
        title: 'Drying & Odor Control',
        description:
          'Commercial-grade air scrubbers and drying equipment restore normal indoor air quality.',
      },
      {
        title: 'Compliance Sign-Off',
        description:
          'We deliver organized post-remediation documentation for your internal records.',
      },
    ],
    whenToCall: [
      'After an industrial or workplace injury involving blood or bodily fluids',
      'When a retail, hotel, or multi-family unit experiences a biohazard or sewage event',
      'When you need a single certified partner for multi-site commercial properties',
    ],
    discretionNote:
      'Protecting your brand reputation and employee safety go hand in hand. We work discreetly, rapidly, and thoroughly.',
    faqs: [
      {
        question: 'Can you work overnight so our business can open on time?',
        answer:
          'Yes. Our commercial teams operate 24/7 and regularly perform overnight or weekend remediations.',
      },
      {
        question: 'Do you handle large-scale or multi-location commercial portfolios?',
        answer:
          'Yes. 360 Brokers LLC operates locally, nationwide across the U.S., and internationally by request.',
      },
      {
        question: 'Can we set up a priority response relationship before an incident occurs?',
        answer:
          'Yes. Contact our team to discuss commercial readiness and priority dispatch.',
      },
    ],
    relatedSlugs: ['infectious-disease-decontamination', 'hazardous-waste-removal', 'sewage-contamination-cleanup'],
  },
  {
    slug: 'drywall-cleaning',
    title: 'Drywall Cleaning',
    shortTitle: 'Drywall Cleaning',
    tagline: 'Surface decontamination, soot and smoke cleaning, and drywall restoration.',
    metaDescription:
      'Specialized drywall cleaning, soot removal, and surface decontamination. Salvage intact walls or prepare compromised drywall safely.',
    imageSlot: 'service-drywall',
    imageAlt: 'Clean, smooth interior drywall surface in a well-lit restored room',
    heroPromise:
      'Not every affected wall needs immediate demolition, and not every stained surface is safe to paint over. We clean, decontaminate, and restore drywall properly.',
    overviewParagraphs: [
      'Drywall is porous and easily absorbs smoke soot, biological residue, airborne odors, and moisture. Simply painting over contaminated drywall traps odors and pathogens behind the surface—often causing stains and smells to bleed back through.',
      'Using IICRC-certified methods across Fire & Smoke Damage Restoration, Odor Control, and Trauma & Crime Scene remediation, 360 Brokers LLC evaluates which drywall surfaces can be safely cleaned and sealed, and which sections must be removed for complete structural hygiene.',
    ],
    covers: [
      'Dry chemical sponge and HEPA vacuuming for smoke, soot, and fine particulate',
      'Targeted surface decontamination for biological or microbial residue on intact walls',
      'Moisture testing to identify hidden saturation behind paint or wallpaper',
      'Selective removal of compromised drywall sections when structural replacement is required',
      'Odor neutralization and surface preparation for primer and paint',
    ],
    process: [
      {
        title: 'Surface & Moisture Assessment',
        description:
          'We test whether the drywall is structurally sound or compromised beneath the surface.',
      },
      {
        title: 'Dry Particulate & Soot Removal',
        description:
          'Specialized sponges and HEPA vacuums lift dry residue without smearing it into pores.',
      },
      {
        title: 'Wet Cleaning & Decontamination',
        description:
          'Appropriate cleaning agents and disinfectants treat remaining surface contamination.',
      },
      {
        title: 'Odor Control & Readiness Check',
        description:
          'Walls are dried, checked for lingering odor, and left ready for sealing or refinishing.',
      },
    ],
    whenToCall: [
      'After smoke, soot, or fire residue settles on interior walls and ceilings',
      'Following biohazard, hoarding, or moisture events where walls need verified decontamination',
      'Before priming or repainting a previously contaminated room',
    ],
    discretionNote:
      'Honest assessment saves unnecessary tear-out when walls can be safely restored—and protects your health when removal is the right call.',
    faqs: [
      {
        question: 'Can you always clean drywall instead of replacing it?',
        answer:
          'Surface soot or light contamination on dry, intact drywall can often be cleaned. However, drywall saturated with sewage, deep biological fluids, or heavy mold must be removed.',
      },
      {
        question: 'Why shouldn’t we just wash soot off with soap and water?',
        answer:
          'Water and household soap can drive oily soot deeper into porous drywall paper, creating permanent staining.',
      },
      {
        question: 'Do you also handle odor control alongside drywall cleaning?',
        answer:
          'Yes. We pair surface cleaning with IICRC-certified odor control so smells don’t linger.',
      },
    ],
    relatedSlugs: ['crime-scene-cleanup', 'unattended-death-cleanup', 'sewage-contamination-cleanup'],
  },
];

export function getServiceBySlug(slug: string | undefined): BiohazardService | undefined {
  if (!slug) return undefined;
  return BIOHAZARD_SERVICES.find((s) => s.slug === slug);
}
