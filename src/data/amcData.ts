import { AMCPackage } from '../types';

export const AMC_PACKAGES: AMCPackage[] = [
  {
    id: 'quick-fix',
    name: 'Quick Fix',
    coverage: 'Ideal for small operations requiring fast support instance relief.',
    timings: '10 AM to 6 PM',
    responseTime: '< 45 mins OL (Online) & Within 24 Hours OS (On-Site)',
    extraSiteVisit: 'Not Applicable (Charged per visit)',
    networking: 'Not Included',
    complementaryVisit: 'NA',
    accountManager: 'NA',
    targetCities: 'Delhi & Noida NCR (Standard Charges)',
    features: [
      'Up to 3 software (SW) issues in 1 computer',
      'Cost for 1 support instance only',
      '1 week support warranty on the addressed problem',
      'Perfect for quick PC tune-up, diagnostics or virus removal'
    ],
    pricing: [
      { range: '5 - 10 PCs', price: 'Rs. 600/-', note: 'Per Computer' }
    ]
  },
  {
    id: 'delhi-corp',
    name: 'Delhi Business AMC',
    coverage: 'Standard maintenance contract designed for organizations based in Delhi.',
    timings: '10 AM to 6 PM',
    responseTime: '< 45 mins OL (Online) & Within 24 Business Hours OS (On-Site)',
    extraSiteVisit: 'Site Visit @ Rs. 300/- extra after contracted visits',
    networking: 'Basic Included*',
    complementaryVisit: 'Monthly Preventative Inspection Visit',
    accountManager: 'Dedicated Account Manager assigned to your firm',
    targetCities: 'Delhi East & Delhi North West (Primary Coverage)',
    features: [
      'Computer / Laptop / AIO / Printer support',
      'Unlimited Support On-Remote',
      'Comprehensive software troubleshooting',
      'Regular physical cleanup & health checks',
      'Free software patch updates'
    ],
    pricing: [
      { range: '5 - 10 PCs', price: 'Rs. 2000/-', note: 'Annually Per Device' },
      { range: '11 - 25 PCs', price: 'Rs. 1800/-', note: 'Annually Per Device' },
      { range: '25+ PCs', price: 'Custom Quote', note: 'Call for Custom Dynamic Rates' }
    ]
  },
  {
    id: 'noida-ncr-corp',
    name: 'Noida & NCR Business AMC',
    coverage: 'Extended maintenance contract designed for companies in Noida & surrounding NCR regions.',
    timings: '10 AM to 6 PM',
    responseTime: '< 45 mins OL (Online) & Within 24 Business Hours OS (On-Site)',
    extraSiteVisit: 'Site Visit @ Rs. 350/- extra after contracted visits',
    networking: 'Basic Included*',
    complementaryVisit: 'Monthly Preventative Inspection Visit',
    accountManager: 'Dedicated Account Manager assigned to your firm',
    targetCities: 'Noida, Gurgaon, Ghaziabad & Faridabad (NCR Coverage)',
    features: [
      'Computer / Laptop / AIO / Printer support',
      'Unlimited Support On-Remote',
      'Cross-office remote sharing and network routing',
      'Server diagnostics configuration assistance',
      'Dedicated backup configuration strategy'
    ],
    pricing: [
      { range: '5 - 10 PCs', price: 'Rs. 2400/-', note: 'Annually Per Device' },
      { range: '11 - 25 PCs', price: 'Rs. 2200/-', note: 'Annually Per Device' },
      { range: '25+ PCs', price: 'Custom Quote', note: 'Call for Custom Dynamic Rates' }
    ]
  }
];

export const SERVICE_LOCATIONS = [
  {
    name: 'Delhi - North West Hub',
    address: 'Aggarwal Prestige Mall, Netaji Subhash Place, Pitampura, New Delhi, 110034',
    phone: '+91 99990 AMC365 / +91 11-45091212',
    email: 'delhi.support@computeindia.com',
    coverage: 'Delhi North West, Rohini, Pitampura, Shalimar Bagh, East Delhi, Shahdara, Laxmi Nagar',
    type: 'Corporate Headquarters'
  },
  {
    name: 'Noida - IT Corridor Hub',
    address: 'Logix Technova, Sector 132, Expressway Office Corridor, Noida, Uttar Pradesh, 201304',
    phone: '+91 98990 AMC365 / +91 120-4089300',
    email: 'ncr.support@computeindia.com',
    coverage: 'Noida Central, Greater Noida, Sector 62, Sector 18, Ghaziabad, Indirapuram, Vasundhara',
    type: 'Regional Support Center'
  }
];

export const FAQS = [
  {
    question: 'What does a Computer AMC with Compute India cover?',
    answer: 'An Annual Maintenance Contract (AMC) covers comprehensive preventative maintenance, hardware testing, software installation & troubleshooting, OS updates, malware scans, network configuration, and printer connectivity. Under business packages, we provide unlimited remote assistance and structured physical site visits.'
  },
  {
    question: 'What is the distinction between Remote Support and On-Site Support response times?',
    answer: 'Remote Support (OL) is initiated within 45 minutes of a logged ticket. For issues requiring hardware swaps or manual setups, an engineer visits your office (OS) within 24 business hours as guaranteed by our SLAs.'
  },
  {
    question: 'How do extra site visits work after the contracted limit is reached?',
    answer: 'Each contract includes a fixed set of complimentary preventative visits (e.g. Monthly visits). If you require active physical support beyond your quota, Delhi sites are charged at Rs. 300 per visit, and Noida/NCR sites are charged at Rs. 350 per visit.'
  },
  {
    question: 'Why does an AMC avoid deep financial pain for small businesses?',
    answer: 'Without an AMC, a single system motherboard glitch, server fallout, or secure database recovery can cost upwards of Rs. 5,000 to Rs. 15,000 in technician charges alone. With our AMC, you pay a small fixed annual fee starting at just Rs. 1,800/device, which includes free unlimited replacements/repairs diagnosis and expert consultations.'
  }
];
