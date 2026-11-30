'use client';
import { DetectionMarquee } from '@/components/DetectionMarquee';
import HeroSignalConstellation from '@/components/HeroSignalConstellation';
import TelemetryRadarBento from '@/components/TelemetryRadarBento';
import AppleFeatureShowcase from '@/components/AppleFeatureShowcase';

import { createPortal } from "react-dom";
import { SiteFooter } from "../components/SiteChrome";
import Link from "next/link";
import { SeoHomeSections } from "../components/SeoHomeSections";

import React, { useEffect, useRef, useState } from 'react';
import { initializePaddle, Paddle } from '@paddle/paddle-js';
import {
  Search,
  ShieldCheck,
  Lock,
  Globe,
  PhoneCall,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Radar,
  Fingerprint,
  Zap,
  ArrowRight,
  ChevronDown,
  Radio,
  ShieldAlert,
  Cpu,
  UserSearch,
  PhoneForwarded,
  Share2,
  HeartHandshake,
  Users,
  Scale,
  MessageSquareWarning,
  ShoppingBag,
  Coins,
  BadgeCheck,
  CreditCard,
} from "@/components/NumoraIcons";

interface CountryOption {
  iso: string;
  name: string;
  dialCode: string;
}

interface PassWallet {
  transactionId: string;
  accessToken?: string;
  expiresAt?: string;
  planId: 'single' | 'pro';
  planLabel: string;
  creditsRemaining: number;
  unlockedNumbers: string[];
}

const WALLET_STORAGE_KEY = 'numora_pass_wallet_v1';

const COUNTRY_CODES: CountryOption[] = [
  { iso: 'AL', name: 'Albania', dialCode: '+355' },
  { iso: 'US', name: 'United States', dialCode: '+1' },
  { iso: 'GB', name: 'United Kingdom', dialCode: '+44' },
  { iso: 'DE', name: 'Germany', dialCode: '+49' },
  { iso: 'IT', name: 'Italy', dialCode: '+39' },
  { iso: 'FR', name: 'France', dialCode: '+33' },
  { iso: 'ES', name: 'Spain', dialCode: '+34' },
  { iso: 'CA', name: 'Canada', dialCode: '+1' },
  { iso: 'AF', name: 'Afghanistan', dialCode: '+93' },
  { iso: 'AX', name: 'Aland Islands', dialCode: '+358' },
  { iso: 'DZ', name: 'Algeria', dialCode: '+213' },
  { iso: 'AS', name: 'American Samoa', dialCode: '+1-684' },
  { iso: 'AD', name: 'Andorra', dialCode: '+376' },
  { iso: 'AO', name: 'Angola', dialCode: '+244' },
  { iso: 'AI', name: 'Anguilla', dialCode: '+1-264' },
  { iso: 'AG', name: 'Antigua & Barbuda', dialCode: '+1-268' },
  { iso: 'AR', name: 'Argentina', dialCode: '+54' },
  { iso: 'AM', name: 'Armenia', dialCode: '+374' },
  { iso: 'AW', name: 'Aruba', dialCode: '+297' },
  { iso: 'AU', name: 'Australia', dialCode: '+61' },
  { iso: 'AT', name: 'Austria', dialCode: '+43' },
  { iso: 'AZ', name: 'Azerbaijan', dialCode: '+994' },
  { iso: 'BS', name: 'Bahamas', dialCode: '+1-242' },
  { iso: 'BH', name: 'Bahrain', dialCode: '+973' },
  { iso: 'BD', name: 'Bangladesh', dialCode: '+880' },
  { iso: 'BB', name: 'Barbados', dialCode: '+1-246' },
  { iso: 'BY', name: 'Belarus', dialCode: '+375' },
  { iso: 'BE', name: 'Belgium', dialCode: '+32' },
  { iso: 'BZ', name: 'Belize', dialCode: '+501' },
  { iso: 'BJ', name: 'Benin', dialCode: '+229' },
  { iso: 'BM', name: 'Bermuda', dialCode: '+1-441' },
  { iso: 'BT', name: 'Bhutan', dialCode: '+975' },
  { iso: 'BO', name: 'Bolivia', dialCode: '+591' },
  { iso: 'BA', name: 'Bosnia & Herzegovina', dialCode: '+387' },
  { iso: 'BW', name: 'Botswana', dialCode: '+267' },
  { iso: 'BR', name: 'Brazil', dialCode: '+55' },
  { iso: 'IO', name: 'British Indian Ocean Territory', dialCode: '+246' },
  { iso: 'VG', name: 'British Virgin Islands', dialCode: '+1-284' },
  { iso: 'BN', name: 'Brunei', dialCode: '+673' },
  { iso: 'BG', name: 'Bulgaria', dialCode: '+359' },
  { iso: 'BF', name: 'Burkina Faso', dialCode: '+226' },
  { iso: 'BI', name: 'Burundi', dialCode: '+257' },
  { iso: 'KH', name: 'Cambodia', dialCode: '+855' },
  { iso: 'CM', name: 'Cameroon', dialCode: '+237' },
  { iso: 'CV', name: 'Cape Verde', dialCode: '+238' },
  { iso: 'BQ', name: 'Caribbean Netherlands', dialCode: '+599' },
  { iso: 'KY', name: 'Cayman Islands', dialCode: '+1-345' },
  { iso: 'CF', name: 'Central African Republic', dialCode: '+236' },
  { iso: 'TD', name: 'Chad', dialCode: '+235' },
  { iso: 'CL', name: 'Chile', dialCode: '+56' },
  { iso: 'CN', name: 'China', dialCode: '+86' },
  { iso: 'CX', name: 'Christmas Island', dialCode: '+61' },
  { iso: 'CC', name: 'Cocos (Keeling) Islands', dialCode: '+61' },
  { iso: 'CO', name: 'Colombia', dialCode: '+57' },
  { iso: 'KM', name: 'Comoros', dialCode: '+269' },
  { iso: 'CG', name: 'Congo - Brazzaville', dialCode: '+242' },
  { iso: 'CD', name: 'Congo - Kinshasa', dialCode: '+243' },
  { iso: 'CK', name: 'Cook Islands', dialCode: '+682' },
  { iso: 'CR', name: 'Costa Rica', dialCode: '+506' },
  { iso: 'CI', name: 'Cote d Ivoire', dialCode: '+225' },
  { iso: 'HR', name: 'Croatia', dialCode: '+385' },
  { iso: 'CU', name: 'Cuba', dialCode: '+53' },
  { iso: 'CW', name: 'Curacao', dialCode: '+599' },
  { iso: 'CY', name: 'Cyprus', dialCode: '+357' },
  { iso: 'CZ', name: 'Czechia', dialCode: '+420' },
  { iso: 'DK', name: 'Denmark', dialCode: '+45' },
  { iso: 'DJ', name: 'Djibouti', dialCode: '+253' },
  { iso: 'DM', name: 'Dominica', dialCode: '+1-767' },
  { iso: 'DO', name: 'Dominican Republic', dialCode: '+1-809' },
  { iso: 'EC', name: 'Ecuador', dialCode: '+593' },
  { iso: 'EG', name: 'Egypt', dialCode: '+20' },
  { iso: 'SV', name: 'El Salvador', dialCode: '+503' },
  { iso: 'GQ', name: 'Equatorial Guinea', dialCode: '+240' },
  { iso: 'ER', name: 'Eritrea', dialCode: '+291' },
  { iso: 'EE', name: 'Estonia', dialCode: '+372' },
  { iso: 'SZ', name: 'Eswatini', dialCode: '+268' },
  { iso: 'ET', name: 'Ethiopia', dialCode: '+251' },
  { iso: 'FK', name: 'Falkland Islands', dialCode: '+500' },
  { iso: 'FO', name: 'Faroe Islands', dialCode: '+298' },
  { iso: 'FJ', name: 'Fiji', dialCode: '+679' },
  { iso: 'FI', name: 'Finland', dialCode: '+358' },
  { iso: 'GF', name: 'French Guiana', dialCode: '+594' },
  { iso: 'PF', name: 'French Polynesia', dialCode: '+689' },
  { iso: 'GA', name: 'Gabon', dialCode: '+241' },
  { iso: 'GM', name: 'Gambia', dialCode: '+220' },
  { iso: 'GE', name: 'Georgia', dialCode: '+995' },
  { iso: 'GH', name: 'Ghana', dialCode: '+233' },
  { iso: 'GI', name: 'Gibraltar', dialCode: '+350' },
  { iso: 'GR', name: 'Greece', dialCode: '+30' },
  { iso: 'GL', name: 'Greenland', dialCode: '+299' },
  { iso: 'GD', name: 'Grenada', dialCode: '+1-473' },
  { iso: 'GP', name: 'Guadeloupe', dialCode: '+590' },
  { iso: 'GU', name: 'Guam', dialCode: '+1-671' },
  { iso: 'GT', name: 'Guatemala', dialCode: '+502' },
  { iso: 'GG', name: 'Guernsey', dialCode: '+44-1481' },
  { iso: 'GN', name: 'Guinea', dialCode: '+224' },
  { iso: 'GW', name: 'Guinea-Bissau', dialCode: '+245' },
  { iso: 'GY', name: 'Guyana', dialCode: '+592' },
  { iso: 'HT', name: 'Haiti', dialCode: '+509' },
  { iso: 'HN', name: 'Honduras', dialCode: '+504' },
  { iso: 'HK', name: 'Hong Kong', dialCode: '+852' },
  { iso: 'HU', name: 'Hungary', dialCode: '+36' },
  { iso: 'IS', name: 'Iceland', dialCode: '+354' },
  { iso: 'IN', name: 'India', dialCode: '+91' },
  { iso: 'ID', name: 'Indonesia', dialCode: '+62' },
  { iso: 'IR', name: 'Iran', dialCode: '+98' },
  { iso: 'IQ', name: 'Iraq', dialCode: '+964' },
  { iso: 'IE', name: 'Ireland', dialCode: '+353' },
  { iso: 'IM', name: 'Isle of Man', dialCode: '+44-1624' },
  { iso: 'IL', name: 'Israel', dialCode: '+972' },
  { iso: 'JM', name: 'Jamaica', dialCode: '+1-876' },
  { iso: 'JP', name: 'Japan', dialCode: '+81' },
  { iso: 'JE', name: 'Jersey', dialCode: '+44-1534' },
  { iso: 'JO', name: 'Jordan', dialCode: '+962' },
  { iso: 'KZ', name: 'Kazakhstan', dialCode: '+7' },
  { iso: 'KE', name: 'Kenya', dialCode: '+254' },
  { iso: 'KI', name: 'Kiribati', dialCode: '+686' },
  { iso: 'XK', name: 'Kosovo', dialCode: '+383' },
  { iso: 'KW', name: 'Kuwait', dialCode: '+965' },
  { iso: 'KG', name: 'Kyrgyzstan', dialCode: '+996' },
  { iso: 'LA', name: 'Laos', dialCode: '+856' },
  { iso: 'LV', name: 'Latvia', dialCode: '+371' },
  { iso: 'LB', name: 'Lebanon', dialCode: '+961' },
  { iso: 'LS', name: 'Lesotho', dialCode: '+266' },
  { iso: 'LR', name: 'Liberia', dialCode: '+231' },
  { iso: 'LY', name: 'Libya', dialCode: '+218' },
  { iso: 'LI', name: 'Liechtenstein', dialCode: '+423' },
  { iso: 'LT', name: 'Lithuania', dialCode: '+370' },
  { iso: 'LU', name: 'Luxembourg', dialCode: '+352' },
  { iso: 'MO', name: 'Macao', dialCode: '+853' },
  { iso: 'MG', name: 'Madagascar', dialCode: '+261' },
  { iso: 'MW', name: 'Malawi', dialCode: '+265' },
  { iso: 'MY', name: 'Malaysia', dialCode: '+60' },
  { iso: 'MV', name: 'Maldives', dialCode: '+960' },
  { iso: 'ML', name: 'Mali', dialCode: '+223' },
  { iso: 'MT', name: 'Malta', dialCode: '+356' },
  { iso: 'MH', name: 'Marshall Islands', dialCode: '+692' },
  { iso: 'MQ', name: 'Martinique', dialCode: '+596' },
  { iso: 'MR', name: 'Mauritania', dialCode: '+222' },
  { iso: 'MU', name: 'Mauritius', dialCode: '+230' },
  { iso: 'YT', name: 'Mayotte', dialCode: '+262' },
  { iso: 'MX', name: 'Mexico', dialCode: '+52' },
  { iso: 'FM', name: 'Micronesia', dialCode: '+691' },
  { iso: 'MD', name: 'Moldova', dialCode: '+373' },
  { iso: 'MC', name: 'Monaco', dialCode: '+377' },
  { iso: 'MN', name: 'Mongolia', dialCode: '+976' },
  { iso: 'ME', name: 'Montenegro', dialCode: '+382' },
  { iso: 'MS', name: 'Montserrat', dialCode: '+1-664' },
  { iso: 'MA', name: 'Morocco', dialCode: '+212' },
  { iso: 'MZ', name: 'Mozambique', dialCode: '+258' },
  { iso: 'MM', name: 'Myanmar (Burma)', dialCode: '+95' },
  { iso: 'NA', name: 'Namibia', dialCode: '+264' },
  { iso: 'NR', name: 'Nauru', dialCode: '+674' },
  { iso: 'NP', name: 'Nepal', dialCode: '+977' },
  { iso: 'NL', name: 'Netherlands', dialCode: '+31' },
  { iso: 'NC', name: 'New Caledonia', dialCode: '+687' },
  { iso: 'NZ', name: 'New Zealand', dialCode: '+64' },
  { iso: 'NI', name: 'Nicaragua', dialCode: '+505' },
  { iso: 'NE', name: 'Niger', dialCode: '+227' },
  { iso: 'NG', name: 'Nigeria', dialCode: '+234' },
  { iso: 'NU', name: 'Niue', dialCode: '+683' },
  { iso: 'NF', name: 'Norfolk Island', dialCode: '+672' },
  { iso: 'KP', name: 'North Korea', dialCode: '+850' },
  { iso: 'MK', name: 'North Macedonia', dialCode: '+389' },
  { iso: 'MP', name: 'Northern Mariana Islands', dialCode: '+1-670' },
  { iso: 'NO', name: 'Norway', dialCode: '+47' },
  { iso: 'OM', name: 'Oman', dialCode: '+968' },
  { iso: 'PK', name: 'Pakistan', dialCode: '+92' },
  { iso: 'PW', name: 'Palau', dialCode: '+680' },
  { iso: 'PS', name: 'Palestinian Territories', dialCode: '+970' },
  { iso: 'PA', name: 'Panama', dialCode: '+507' },
  { iso: 'PG', name: 'Papua New Guinea', dialCode: '+675' },
  { iso: 'PY', name: 'Paraguay', dialCode: '+595' },
  { iso: 'PE', name: 'Peru', dialCode: '+51' },
  { iso: 'PH', name: 'Philippines', dialCode: '+63' },
  { iso: 'PN', name: 'Pitcairn Islands', dialCode: '+64' },
  { iso: 'PL', name: 'Poland', dialCode: '+48' },
  { iso: 'PT', name: 'Portugal', dialCode: '+351' },
  { iso: 'PR', name: 'Puerto Rico', dialCode: '+1-787' },
  { iso: 'QA', name: 'Qatar', dialCode: '+974' },
  { iso: 'RE', name: 'Reunion', dialCode: '+262' },
  { iso: 'RO', name: 'Romania', dialCode: '+40' },
  { iso: 'RU', name: 'Russia', dialCode: '+7' },
  { iso: 'RW', name: 'Rwanda', dialCode: '+250' },
  { iso: 'WS', name: 'Samoa', dialCode: '+685' },
  { iso: 'SM', name: 'San Marino', dialCode: '+378' },
  { iso: 'ST', name: 'Sao Tome & Principe', dialCode: '+239' },
  { iso: 'SA', name: 'Saudi Arabia', dialCode: '+966' },
  { iso: 'SN', name: 'Senegal', dialCode: '+221' },
  { iso: 'RS', name: 'Serbia', dialCode: '+381' },
  { iso: 'SC', name: 'Seychelles', dialCode: '+248' },
  { iso: 'SL', name: 'Sierra Leone', dialCode: '+232' },
  { iso: 'SG', name: 'Singapore', dialCode: '+65' },
  { iso: 'SX', name: 'Sint Maarten', dialCode: '+1-721' },
  { iso: 'SK', name: 'Slovakia', dialCode: '+421' },
  { iso: 'SI', name: 'Slovenia', dialCode: '+386' },
  { iso: 'SB', name: 'Solomon Islands', dialCode: '+677' },
  { iso: 'SO', name: 'Somalia', dialCode: '+252' },
  { iso: 'ZA', name: 'South Africa', dialCode: '+27' },
  { iso: 'KR', name: 'South Korea', dialCode: '+82' },
  { iso: 'SS', name: 'South Sudan', dialCode: '+211' },
  { iso: 'LK', name: 'Sri Lanka', dialCode: '+94' },
  { iso: 'BL', name: 'St. Barthelemy', dialCode: '+590' },
  { iso: 'SH', name: 'St. Helena', dialCode: '+290' },
  { iso: 'KN', name: 'St. Kitts & Nevis', dialCode: '+1-869' },
  { iso: 'LC', name: 'St. Lucia', dialCode: '+1-758' },
  { iso: 'MF', name: 'St. Martin', dialCode: '+590' },
  { iso: 'PM', name: 'St. Pierre & Miquelon', dialCode: '+508' },
  { iso: 'VC', name: 'St. Vincent & Grenadines', dialCode: '+1-784' },
  { iso: 'SD', name: 'Sudan', dialCode: '+249' },
  { iso: 'SR', name: 'Suriname', dialCode: '+597' },
  { iso: 'SJ', name: 'Svalbard & Jan Mayen', dialCode: '+47' },
  { iso: 'SE', name: 'Sweden', dialCode: '+46' },
  { iso: 'CH', name: 'Switzerland', dialCode: '+41' },
  { iso: 'SY', name: 'Syria', dialCode: '+963' },
  { iso: 'TW', name: 'Taiwan', dialCode: '+886' },
  { iso: 'TJ', name: 'Tajikistan', dialCode: '+992' },
  { iso: 'TZ', name: 'Tanzania', dialCode: '+255' },
  { iso: 'TH', name: 'Thailand', dialCode: '+66' },
  { iso: 'TL', name: 'Timor-Leste', dialCode: '+670' },
  { iso: 'TG', name: 'Togo', dialCode: '+228' },
  { iso: 'TK', name: 'Tokelau', dialCode: '+690' },
  { iso: 'TO', name: 'Tonga', dialCode: '+676' },
  { iso: 'TT', name: 'Trinidad & Tobago', dialCode: '+1-868' },
  { iso: 'TN', name: 'Tunisia', dialCode: '+216' },
  { iso: 'TR', name: 'Turkey', dialCode: '+90' },
  { iso: 'TM', name: 'Turkmenistan', dialCode: '+993' },
  { iso: 'TC', name: 'Turks & Caicos Islands', dialCode: '+1-649' },
  { iso: 'TV', name: 'Tuvalu', dialCode: '+688' },
  { iso: 'VI', name: 'U.S. Virgin Islands', dialCode: '+1-340' },
  { iso: 'UG', name: 'Uganda', dialCode: '+256' },
  { iso: 'UA', name: 'Ukraine', dialCode: '+380' },
  { iso: 'AE', name: 'United Arab Emirates', dialCode: '+971' },
  { iso: 'UY', name: 'Uruguay', dialCode: '+598' },
  { iso: 'UZ', name: 'Uzbekistan', dialCode: '+998' },
  { iso: 'VU', name: 'Vanuatu', dialCode: '+678' },
  { iso: 'VA', name: 'Vatican City', dialCode: '+39' },
  { iso: 'VE', name: 'Venezuela', dialCode: '+58' },
  { iso: 'VN', name: 'Vietnam', dialCode: '+84' },
  { iso: 'WF', name: 'Wallis & Futuna', dialCode: '+681' },
  { iso: 'EH', name: 'Western Sahara', dialCode: '+212' },
  { iso: 'YE', name: 'Yemen', dialCode: '+967' },
  { iso: 'ZM', name: 'Zambia', dialCode: '+260' },
  { iso: 'ZW', name: 'Zimbabwe', dialCode: '+263' },
];

const SAMPLE_NUMBERS = [
  { label: 'US Line', iso: 'US', dialCode: '+1', localNumber: '212 555 0199' },
  { label: 'UK Mobile', iso: 'GB', dialCode: '+44', localNumber: '7911 123456' },
];

const SCAN_STAGES = [
  'Validating international numbering plan...',
  'Querying carrier registry & line routing...',
  'Checking public social media & identity graphs...',
  'Evaluating fraud & VoIP burner risk signals...',
];

const WORKFLOW_STEPS = [
  {
    step: 'Step 01',
    badge: 'E.164 Global Input',
    title: 'Enter the Number You Want to Check',
    description:
      'Select a country flag or paste any international number from an unknown text, missed call, or dating profile.',
    bullets: [
      { label: 'Query Sources', value: 'SMS, Missed Calls, Profiles' },
      { label: 'Coverage', value: '190+ Countries' },
      { label: 'Opt-Out Respect', value: 'Suppressed Numbers Blocked' },
    ],
    icon: PhoneCall,
  },
  {
    step: 'Step 02',
    badge: 'Social & Carrier Audit',
    title: 'NumoraLookup Scans Social & Telecom Signals',
    description:
      'Checks carrier routing, mobile vs. VoIP burner status, fraud indicators, and publicly indexed social media and identity records.',
    bullets: [
      { label: 'Social Footprint', value: 'LinkedIn, Facebook, X, GitHub' },
      { label: 'Line Classification', value: 'Mobile, Landline & VoIP' },
      { label: 'Risk Scoring', value: 'Low, Medium & High Signals' },
    ],
    icon: Radar,
  },
  {
    step: 'Step 03',
    badge: 'Structured Dossier',
    title: 'Review the Identity & Risk Dossier',
    description:
      'Unlock matched social media profiles, associated names, linked emails, carrier telemetry, and deep forensics on demand.',
    bullets: [
      { label: 'Core Telemetry', value: 'Carrier, Origin & Risk Level' },
      { label: 'Full Dossier', value: 'Social Profiles, Name & Emails' },
      { label: 'Decision Support', value: 'Verify, Ignore, or Block' },
    ],
    icon: ShieldCheck,
  },
];

const FORENSICS_MODULES = [
  {
    id: 'identity',
    category: 'identity',
    tag: 'SOCIAL & IDENTITY GRAPH',
    title: 'Social Media Profiles & Identity Clues',
    subtitle: 'Discover publicly indexed LinkedIn, Facebook, X/Twitter, GitHub, and linked emails',
    description:
      'Cross-references the phone number against global public identity and workforce records to surface matched social media profiles, associated names, job roles, and linked emails on unlock.',
    pills: ['LinkedIn', 'Facebook', 'X / Twitter', 'GitHub', 'Linked Emails'],
    specs: [
      ['Social Discovery', 'Public Profile URLs & Handles'],
      ['Identity Fields', 'Name, Role, Company & Emails'],
      ['Privacy Controls', 'Self-Serve Opt-Out Registry'],
    ],
    icon: UserSearch,
  },
  {
    id: 'carrier',
    category: 'carrier',
    tag: 'CARRIER TELEMETRY',
    title: 'Line Routing & Carrier Registry',
    subtitle: 'Identify the network operator and line classification behind a number',
    description:
      'Inspects international numbering metadata to determine whether a number belongs to a traditional mobile operator, landline, or virtual/VoIP provider.',
    specs: [
      ['Line Type', 'Mobile, Landline, or VoIP'],
      ['Geographic Scope', 'Country & Regional Area'],
      ['Lookup Cache', 'Instant Lookup Cache'],
    ],
    icon: Radio,
  },
  {
    id: 'abuse',
    category: 'risk',
    tag: 'ABUSE INTELLIGENCE',
    title: 'Spam & Fraud Risk Signals',
    subtitle: 'Spot high-risk patterns across unexpected calls and messages',
    description:
      'Highlights elevated fraud or spam risk indicators so you can think twice before sharing personal details or sending money.',
    pills: ['Fake Delivery Texts', 'Impersonation', 'Robocall Risk', 'High-Risk Lines'],
    specs: [
      ['Risk Tiers', 'Low / Medium / High'],
      ['Pre-Check Speed', 'Under 2 Seconds'],
    ],
    icon: ShieldAlert,
  },
  {
    id: 'voip',
    category: 'risk',
    tag: 'LINE FINGERPRINT',
    title: 'VoIP & Virtual Burner Detection',
    subtitle: 'Distinguish app-based or virtual lines from standard carrier lines',
    description:
      'Helps identify when a number is flagged as Non-Fixed VoIP (such as TextNow or Google Voice) rather than a direct physical carrier SIM.',
    specs: [
      ['Detection Focus', 'VoIP & Virtual Gateways'],
      ['Verification', 'E.164 Numbering Validation'],
    ],
    icon: Cpu,
  },
  {
    id: 'spoof',
    category: 'carrier',
    tag: 'NUMBER HYGIENE',
    title: 'Format & Reachability Check',
    subtitle: 'Catch malformed, unroutable, or invalid numbers immediately',
    description:
      'Validates E.164 formatting before querying upstream data, preventing wasted lookups on mistyped or invalid numbers.',
    specs: [
      ['Validation Engine', 'International Format Engine'],
      ['Error Feedback', 'Clear Invalid-Format Alerts'],
    ],
    icon: PhoneForwarded,
  },
  {
    id: 'context',
    category: 'identity',
    tag: 'INVESTIGATION CONTEXT',
    title: 'All-in-One Social & Telecom Dossier',
    subtitle: 'Combine public social profiles with carrier telemetry in one view',
    description:
      'Brings matched social media links, identity metadata, carrier routing, VoIP burner detection, and risk scores into one clean dossier view.',
    specs: [
      ['Access Mode', 'Browser-Based · No App'],
      ['Compliance', 'Non-FCRA Informational Use'],
    ],
    icon: Share2,
  },
];

const USE_CASES = [
  {
    id: 'dating',
    label: 'Online Dating',
    badge: 'Catfish & Safety Check',
    title: 'Verify Social Profiles & Burners Before Moving Off-App',
    description:
      'Check whether an unfamiliar number connects to real public social media profiles and a physical mobile SIM—or an anonymous VoIP burner app.',
    points: [
      ['Primary Focus', 'Social Profiles & Catfish Vetting'],
      ['Line Signal', 'Carrier SIM vs. VoIP Burner'],
      ['Target Alert', 'Never Notifies Number'],
    ],
    icon: HeartHandshake,
  },
  {
    id: 'calls',
    label: 'Unknown Calls & Texts',
    badge: 'Spam Triage',
    title: 'Screening Unexpected Calls & Wrong-Number Texts',
    description:
      'Look up unknown numbers claiming to be deliveries, recruiters, or wrong-number texts to check for social footprint, carrier origin, and VoIP flags.',
    points: [
      ['Primary Focus', 'Phishing & Identity Screening'],
      ['Speed', 'Instant Browser Lookup'],
      ['Action', 'Verify, Ignore, or Block'],
    ],
    icon: MessageSquareWarning,
  },
  {
    id: 'marketplace',
    label: 'Buying & Selling',
    badge: 'Deal Context',
    title: 'Verifying Buyers, Sellers & Remote Contacts',
    description:
      'Corroborate linked public social profiles, associated names, and carrier origin before coordinating meetups, deposits, or freelance deals.',
    points: [
      ['Primary Focus', 'Social & Contact Verification'],
      ['Line Signal', 'Carrier & Region Match'],
      ['Privacy', 'Opt-Out Registry Supported'],
    ],
    icon: ShoppingBag,
  },
  {
    id: 'family',
    label: 'Family & General',
    badge: 'Everyday Use',
    title: 'Quick Identity & Carrier Context Worldwide',
    description:
      'Look up unfamiliar numbers across 190+ countries cleanly on desktop or mobile with transparent one-time passes and clear privacy boundaries.',
    points: [
      ['Primary Focus', 'Public Profiles & Carrier Intel'],
      ['Coverage', '190+ Country Codes'],
      ['Compliance', 'Not for FCRA Screening'],
    ],
    icon: Users,
  },
];

function CountryFlag({ iso, name }: { iso: string; name: string }) {
  return (
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt={`${name} flag`}
      className="w-5 h-3.5 rounded-[2px] object-cover shrink-0 border border-white/15"
      loading="lazy"
    />
  );
}

function buildInternationalNumber(dialCode: string, rawInput: string): string {
  const trimmed = rawInput.trim();
  if (trimmed.startsWith('+')) {
    return trimmed;
  }
  const primaryPrefix = dialCode.split('-')[0];
  const cleanedLocal = trimmed.replace(/^0+/, '');
  return `${primaryPrefix} ${cleanedLocal}`.trim();
}

export default function NumoraHome() {
  const [paddle, setPaddle] = useState<Paddle>();
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(COUNTRY_CODES[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [scanStageIndex, setScanStageIndex] = useState(0);
  const [error, setError] = useState('');
  const [result, setResult] = useState<any>(null);
  const [unlocked, setUnlocked] = useState(false);
  const [forensicsFilter, setForensicsFilter] = useState<'all' | 'carrier' | 'risk' | 'identity'>('all');
  const [activeUseCase, setActiveUseCase] = useState<string>('dating');

  // Upgraded payment & pass-selection states
  const [selectedPlan, setSelectedPlan] = useState<'single' | 'pro'>('pro');
  const [checkoutOpening, setCheckoutOpening] = useState<'single' | 'pro' | null>(null);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [paymentStatusMessage, setPaymentStatusMessage] = useState<string>('');
  const [wallet, setWallet] = useState<PassWallet | null>(null);
  const [homeMobileMenuOpen, setHomeMobileMenuOpen] = useState<boolean>(false);

  const pickerRef = useRef<HTMLDivElement>(null);
  const activeTargetNumberRef = useRef<string>('');
  const activePlanRef = useRef<'single' | 'pro'>('pro');

  useEffect(() => {
    activePlanRef.current = selectedPlan;
  }, [selectedPlan]);

  useEffect(() => {
    let loadedWallet: PassWallet | null = null;
    try {
      const saved = window.localStorage.getItem(WALLET_STORAGE_KEY);
      if (saved) {
        const parsed: PassWallet = JSON.parse(saved);
        if (parsed?.transactionId || parsed?.accessToken) {
          loadedWallet = parsed;
          setWallet(parsed);
        }
      }
    } catch {
      // ignore storage access issues
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const numberParam = params.get('number')?.trim();
      if (numberParam) {
        setPhoneInput(numberParam);
        const normalized = numberParam.replace(/[^\d+]/g, '');
        const matched = [...COUNTRY_CODES]
          .sort((a, b) => b.dialCode.replace('-', '').length - a.dialCode.replace('-', '').length)
          .find((c) => normalized.startsWith(c.dialCode.replace('-', '')));
        if (matched) setSelectedCountry(matched);
        runLookup(numberParam, loadedWallet?.transactionId, loadedWallet?.accessToken, true);
      }
    } catch {
      // ignore URL parsing issues
    }
  }, []);

  const persistWallet = (next: PassWallet) => {
    setWallet(next);
    try {
      window.localStorage.setItem(WALLET_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage access issues
    }
  };

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) {
      initializePaddle({
        environment:
          process.env.NEXT_PUBLIC_PADDLE_ENV === 'production' ? 'production' : 'sandbox',
        token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        eventCallback: async (event) => {
          const payload = (event as any)?.data as
            | { transaction_id?: string; custom_data?: Record<string, unknown> }
            | undefined;

          if (event?.name === 'checkout.completed' && payload?.transaction_id) {
            const txId = String(payload.transaction_id);
            const customData = payload.custom_data || {};
            const planHint: 'single' | 'pro' =
              customData.planType === 'single_report' ||
              customData.planId === 'single'
                ? 'single'
                : customData.planType === 'pro_pass' ||
                  customData.planId === 'pro'
                ? 'pro'
                : activePlanRef.current;

            const targetNum =
              activeTargetNumberRef.current ||
              buildInternationalNumber(selectedCountry.dialCode, phoneInput);

            setCheckoutOpening(null);
            setVerifyingPayment(true);
            setPaymentStatusMessage('Verifying your Paddle receipt and unlocking full dossier...');

            try {
              const verifyRes = await fetch('/api/verify-payment', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  transactionId: txId,
                  e164Number: targetNum,
                  planHint,
                }),
              });
              const verifyData = await verifyRes.json().catch(() => ({}));

              const granted = Number(
                verifyData?.creditsGranted || (planHint === 'pro' ? 12 : 4)
              );

              const nextWallet: PassWallet = {accessToken: typeof verifyData?.accessToken === 'string' ? verifyData.accessToken : undefined,
                
                transactionId: txId,
                planId: planHint,
                planLabel:
                  planHint === 'pro' ? 'Premium Pass (12 Credits)' : 'Standard Pass (4 Credits)',
                creditsRemaining: typeof verifyData?.creditsRemaining === 'number' ? verifyData.creditsRemaining : Math.max(0, granted - 1),
                unlockedNumbers: Array.isArray(verifyData?.unlockedNumbers) && verifyData.unlockedNumbers.length > 0 ? verifyData.unlockedNumbers : [targetNum],
              };
              persistWallet(nextWallet);

              await runLookup(targetNum, txId, nextWallet.accessToken, true);
              setPaymentStatusMessage(
                `Pass verified! ${Math.max(0, granted - 1)} bonus ${
                  Math.max(0, granted - 1) === 1 ? 'credit' : 'credits'
                } added to your session.`
              );
            } catch {
              await runLookup(targetNum, txId);
            } finally {
              setVerifyingPayment(false);
            }
          } else if (event?.name === 'checkout.closed') {
            setCheckoutOpening(null);
          }
        },
      }).then((paddleInstance) => {
        if (paddleInstance) setPaddle(paddleInstance);
      });
    }
  }, [selectedCountry.dialCode, phoneInput]);

  useEffect(() => {
    if (!loading) {
      setScanStageIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setScanStageIndex((prev) => (prev + 1) % SCAN_STAGES.length);
    }, 650);
    return () => clearInterval(interval);
  }, [loading]);

  const filteredCountries = COUNTRY_CODES.filter((c) => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.dialCode.toLowerCase().includes(q) ||
      c.iso.toLowerCase().includes(q)
    );
  });

  const visibleModules =
    forensicsFilter === 'all'
      ? FORENSICS_MODULES
      : FORENSICS_MODULES.filter((m) => m.category === forensicsFilter);

  const currentUseCase = USE_CASES.find((u) => u.id === activeUseCase) || USE_CASES[0];

  const runLookup = async (
    targetNumber: string,
    txId?: string,
    accessToken?: string,
    onlyIfAlreadyUnlocked = false
  ) => {
    setError('');
    setPaymentStatusMessage('');
    setLoading(true);
    activeTargetNumberRef.current = targetNumber;

    try {
      const res = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawNumber: targetNumber,
          transactionId: txId,
          accessToken,
          onlyIfAlreadyUnlocked,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error);
        setResult(null);
      } else {
        setResult(data.report);
        setUnlocked(Boolean(data.unlocked));
        if (data.walletState) {
          persistWallet(data.walletState);
        }
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e?: React.FormEvent, txId?: string) => {
    if (e) e.preventDefault();
    const fullNumber = buildInternationalNumber(selectedCountry.dialCode, phoneInput);
    const activeTx =
      txId ||
      (wallet && wallet.unlockedNumbers.includes(fullNumber) ? wallet.transactionId : undefined);
    await runLookup(fullNumber, activeTx, wallet?.accessToken, true);
  };

  const handleSampleClick = async (sample: (typeof SAMPLE_NUMBERS)[number]) => {
    const matchedCountry =
      COUNTRY_CODES.find((c) => c.iso === sample.iso) || selectedCountry;
    setSelectedCountry(matchedCountry);
    setPhoneInput(sample.localNumber);
    const fullNum = `${sample.dialCode} ${sample.localNumber}`;
    const existingTx =
      wallet && wallet.unlockedNumbers.includes(fullNum) ? wallet.transactionId : undefined;
    await runLookup(fullNum, existingTx, wallet?.accessToken, true);
  };

  const handleUseCreditUnlock = async () => {
    if (!wallet || !result?.e164) return;
    setVerifyingPayment(true);
    setPaymentStatusMessage('');
    try {
      const verifyRes = await fetch('/api/verify-payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transactionId: wallet.transactionId,
          e164Number: result.e164,
          planHint: wallet.planId,
        }),
      });

      if (!verifyRes.ok) {
        const errData = await verifyRes.json().catch(() => ({}));
        setError(errData?.error || 'Could not verify your pass credit.');
        return;
      }

      const alreadyUnlocked = wallet.unlockedNumbers.includes(result.e164);
      const nextCredits = alreadyUnlocked
        ? wallet.creditsRemaining
        : Math.max(0, wallet.creditsRemaining - 1);
      const nextNumbers = alreadyUnlocked
        ? wallet.unlockedNumbers
        : [...wallet.unlockedNumbers, result.e164];

      persistWallet({
        ...wallet,
        creditsRemaining: nextCredits,
        unlockedNumbers: nextNumbers,
      });

      const lookupRes = await fetch('/api/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawNumber: result.e164,
          transactionId: wallet.transactionId,
          accessToken: wallet.accessToken,
          onlyIfAlreadyUnlocked: true,
        }),
      });
      const lookupData = await lookupRes.json();

      if (lookupRes.ok && lookupData?.report) {
        setResult(lookupData.report);
        setUnlocked(Boolean(lookupData.unlocked));
      }

      setPaymentStatusMessage(
        `Unlocked ${result.e164} using 1 pass credit (${nextCredits} remaining).`
      );
    } catch {
      setError('Network error while unlocking with credit.');
    } finally {
      setVerifyingPayment(false);
    }
  };

  const openPaddleCheckout = (plan: 'single' | 'pro') => {
    setSelectedPlan(plan);
    activePlanRef.current = plan;

    const priceId =
      plan === 'pro'
        ? process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID
        : process.env.NEXT_PUBLIC_PADDLE_SINGLE_PRICE_ID;

    if (!priceId) {
      setError(
        `Missing ${
          plan === 'pro'
            ? 'NEXT_PUBLIC_PADDLE_PRO_PRICE_ID'
            : 'NEXT_PUBLIC_PADDLE_SINGLE_PRICE_ID'
        } in .env.local.`
      );
      return;
    }

    if (!paddle) {
      setError('Paddle checkout is still initializing. Please try again in a moment.');
      return;
    }

    setError('');
    setCheckoutOpening(plan);

    const fullNumber =
      result?.e164 || buildInternationalNumber(selectedCountry.dialCode, phoneInput);
    activeTargetNumberRef.current = fullNumber;

    try {
      paddle.Checkout.open({
        items: [{ priceId, quantity: 1 }],
        customData: {
          searchedNumber: fullNumber,
          planId: plan,
          planType: plan === 'pro' ? 'pro_pass' : 'single_report',
        },
        settings: {
          displayMode: 'overlay',
          theme: 'dark',
          locale: 'en',
        },
      });
    } catch (err: any) {
      setCheckoutOpening(null);
      setError(err?.message || 'Unable to launch Paddle checkout.');
    }
  };

  const hasCreditForCurrentNumber =
    Boolean(wallet) &&
    (((wallet?.creditsRemaining ?? 0) > 0) ||
      (result?.e164 && (wallet?.unlockedNumbers ?? []).includes(result.e164)));

  return (
    <div className="min-h-screen bg-[#141519] text-slate-100 flex flex-col relative overflow-x-hidden selection:bg-[#4d6fa9]/25 selection:text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          backgroundImage:
            '#141519',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage:
            '#141519',
          backgroundSize: '48px 48px',
        }}
      />

                  <header className="fixed top-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-6xl z-50 rounded-2xl liquid-glass-nav transition-all duration-300">
        <div className="w-full px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          <a
            href="/"
            onClick={() => setHomeMobileMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-3 group min-w-0"
          >
            <img
              src="/logo.jpg"
              alt="NumoraLookup Logo"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl object-cover border border-white/15 shadow-sm shrink-0"
            />
            <span className="text-sm sm:text-xl font-bold tracking-tight text-white truncate">
              NumoraLookup
            </span>
          </a>

          {(() => {
            const creditsCount = wallet?.creditsRemaining ?? 0;
            const hasCredits = creditsCount > 0;
            const navLinkClass =
              "liquid-glass-pill inline-flex items-center justify-center h-9 px-4 rounded-full text-sm text-zinc-200 hover:text-white font-medium whitespace-nowrap";
            const homeCreditBadge = (
              <span
                aria-label={`${creditsCount} ${creditsCount === 1 ? "credit" : "credits"} remaining`}
                className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-full border text-xs font-semibold whitespace-nowrap tabular-nums select-none ${
                  hasCredits
                    ? "bg-[#4d6fa9]/15 border-[#8aa5d6]/35 text-[#b7cceb]"
                    : "bg-[#1b1d23]/80 border-white/[0.12] text-zinc-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                    hasCredits ? "bg-[#8aa5d6]" : "bg-zinc-500"
                  }`}
                />
                <span>
                  {creditsCount} {creditsCount === 1 ? "Credit" : "Credits"}
                </span>
              </span>
            );

            return (
              <>
                <nav className="hidden sm:flex items-center gap-2.5 shrink-0">
                  <a href="/pricing" className={navLinkClass}>
                    Pricing
                  </a>
                  <Link href="/blog" className={navLinkClass}>
                    Blog
                  </Link>
                  <Link href="/dashboard" className={navLinkClass}>
                    Dashboard
                  </Link>
                  {homeCreditBadge}
                </nav>

                <div className="flex sm:hidden items-center gap-2 shrink-0">
                  {homeCreditBadge}
                  <button
                    type="button"
                    onClick={() => setHomeMobileMenuOpen((prev) => !prev)}
                    aria-expanded={homeMobileMenuOpen}
                    aria-label={homeMobileMenuOpen ? "Close menu" : "Open menu"}
                    className="liquid-glass-pill inline-flex items-center justify-center h-9 w-9 rounded-full text-white cursor-pointer"
                  >
                    {homeMobileMenuOpen ? (
                      <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current" fill="none" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
                      </svg>
                    )}
                  </button>
                </div>
              </>
            );
          })()}
        </div>

        {homeMobileMenuOpen && (
          <div className="sm:hidden border-t border-white/[0.08] bg-[#1b1d23]/95 backdrop-blur-md rounded-b-2xl px-4 py-3 space-y-1.5">
            <a
              href="/pricing"
              onClick={() => setHomeMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white transition"
            >
              Pricing
            </a>
            <Link
              href="/blog"
              onClick={() => setHomeMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white transition"
            >
              Blog
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setHomeMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white/[0.06] hover:text-white transition"
            >
              Dashboard
            </Link>
          </div>
        )}
      </header>
      <div id="top" className="h-24 w-full shrink-0" aria-hidden="true" />

      <main className="relative flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-24 animate-fade-up z-20">
        <HeroSignalConstellation>
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-8">
          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.06]">
            Know who’s behind{' '}
            <span className="text-[#8aa5d6]">any phone number.</span>
          </h1>

          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed px-1">
            Enter any international number to uncover publicly indexed social media profiles, associated names, live carrier routing, and VoIP burner signals in seconds, without notifying the owner.
          </p>
        </div>

        <form onSubmit={(e) => handleSearch(e)} className="relative max-w-2xl mx-auto z-40">
          <div className="relative p-1.5 rounded-2xl bg-white/[0.06] border border-white/[0.12] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md z-50">
            <div className="relative flex flex-col sm:flex-row gap-2.5 p-1.5 bg-[#1b1d23]/95 backdrop-blur-xl rounded-[13px] z-40">
              <div className="relative flex items-center flex-1 min-w-0 z-40">
                <div ref={pickerRef} className="relative shrink-0 z-40">
                  <button
                    type="button"
                    aria-label="Select country code"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="liquid-glass-pill flex items-center gap-2 text-white text-sm font-medium px-3 py-2.5 rounded-xl focus:outline-none focus:border-[#8aa5d6] cursor-pointer tabular-nums"
                  >
                    <CountryFlag iso={selectedCountry.iso} name={selectedCountry.name} />
                    <span>{selectedCountry.dialCode}</span>
                    <ChevronDown className="w-4 h-4 text-zinc-400" />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute left-0 mt-2 w-[min(18rem,calc(100vw-2.5rem))] sm:w-80 max-h-72 sm:max-h-80 rounded-2xl bg-[#1b1d23] border border-white/[0.12] shadow-2xl flex flex-col overflow-hidden z-[9999]">
      <div className="relative p-2 border-b border-white/[0.08]">

                        <input
                          type="text"
                          value={countrySearch}
                          onChange={(e) => setCountrySearch(e.target.value)}
                          placeholder="Search all countries or +code..."
                          className="w-full px-3 py-2 rounded-lg bg-white/[0.05] text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-400/60"
                        />
                      
                      </div>
                      <div className="overflow-y-auto divide-y divide-white/[0.04]">
                        {filteredCountries.length > 0 ? (
                          filteredCountries.map((c) => (
                            <button
                              key={`${c.iso}-${c.name}`}
                              type="button"
                              onClick={() => {
                                setSelectedCountry(c);
                                setDropdownOpen(false);
                                setCountrySearch('');
                              }}
                              className="w-full px-3.5 py-2.5 flex items-center justify-between text-left text-xs hover:bg-white/[0.07] transition cursor-pointer"
                            >
                              <span className="flex items-center gap-2.5 text-slate-200 truncate">
                                <CountryFlag iso={c.iso} name={c.name} />
                                <span className="truncate">{c.name}</span>
                              </span>
                              <span className="font-semibold text-[#8aa5d6] tabular-nums ml-2 shrink-0">
                                {c.dialCode}
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className="p-4 text-center text-xs text-zinc-500">
                            No matching country found
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center flex-1 px-3 min-w-0">
                  <PhoneCall className="w-4 h-4 text-[#8aa5d6] mr-2.5 shrink-0" />
                  <input
                    type="tel"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder={
                      selectedCountry.dialCode === '+355' ? '69 200 1234' : '212 555 0199'
                    }
                    className="w-full bg-transparent text-white placeholder-slate-500 focus:outline-none text-base sm:text-lg py-2 tabular-nums min-w-0"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="liquid-glass-blue disabled:opacity-50 text-white font-semibold px-7 py-3.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                {loading ? (
                  <>
                    <Radar className="w-4 h-4 animate-spin" />
                    <span>Scanning...</span>
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    <span>Search Number</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-400">
            <span className="font-medium text-zinc-300">Sample numbers:</span>
            {SAMPLE_NUMBERS.map((sample) => (
              <button
                key={`${sample.iso}-${sample.localNumber}`}
                type="button"
                onClick={() => handleSampleClick(sample)}
                className="liquid-glass-pill inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-zinc-200 cursor-pointer tabular-nums"
              >
                <CountryFlag iso={sample.iso} name={sample.label} />
                <span className="font-medium">{sample.label}:</span>
                <span className="text-[#8aa5d6] font-semibold">
                  {sample.dialCode} {sample.localNumber}
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-zinc-300">
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z" clipRule="evenodd" />
              </svg>
              <span>Instant Results (No Fake Loading Bar)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z" clipRule="evenodd" />
              </svg>
              <span>One-Time Passes (No Subscriptions)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.42l-7.5 7.5a1 1 0 01-1.42 0l-3.5-3.5a1 1 0 111.42-1.42l2.79 2.79 6.79-6.79a1 1 0 011.42 0z" clipRule="evenodd" />
              </svg>
              <span>100% Private (Owner Never Notified)</span>
            </span>
          </div>

          {loading && (() => {
            const totalStages = Math.max(1, SCAN_STAGES.length);
            const currentStep = Math.min(totalStages, scanStageIndex + 1);
            const pct = Math.min(94, Math.round((currentStep / totalStages) * 86) + 8);
            return (
              <div className="mt-5 max-w-xl mx-auto rounded-2xl bg-[#16181e]/95 border border-[#8aa5d6]/25 p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.85)] space-y-3 text-left">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8aa5d6] opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8aa5d6]" />
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-zinc-100 truncate">
                      {SCAN_STAGES[scanStageIndex] || 'Resolving live carrier telemetry...'}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#9cb6e0] tabular-nums shrink-0">
                    {pct}%
                  </span>
                </div>

                <div className="relative h-2 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className="relative h-full rounded-full bg-[#5c7cb0] transition-all duration-500 ease-out overflow-hidden"
                    style={{ width: pct + '%' }}
                  >
                    <span className="numora-scan-sheen absolute inset-0 block" />
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                  <span>Passive Carrier Query · Zero Target Alerts</span>
                  <span className="tabular-nums text-zinc-400">
                    Stage {currentStep}/{totalStages}
                  </span>
                </div>
              </div>
            );
          })()}

          {error && (
            <div className="mt-4 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-sm text-rose-300 flex items-center gap-2 justify-center max-w-xl mx-auto numora-card">
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>
        </HeroSignalConstellation>

        {result && (() => {
          const riskBarWidth =
            result.spamRisk === 'High' ? '88%' : result.spamRisk === 'Medium' ? '54%' : '18%';
          const riskBarTone =
            result.spamRisk === 'High'
              ? 'bg-rose-400'
              : result.spamRisk === 'Medium'
              ? 'bg-[#cfa058]'
              : 'bg-[#8aa5d6]';
          const riskTextTone =
            result.spamRisk === 'High'
              ? 'text-rose-400'
              : result.spamRisk === 'Medium'
              ? 'text-[#dfc087]'
              : 'text-[#8aa5d6]';

          return (
          <div className="mt-8 sm:mt-12 rounded-3xl apple-card overflow-x-clip shadow-2xl">
            {/* Dossier Header */}
            <div className="p-5 sm:p-7 lg:px-8 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4 bg-[#181a20]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#4d6fa9]/16 border border-[#8aa5d6]/30 flex items-center justify-center text-[#9cb6e0] shrink-0">
                  <Fingerprint className="w-5 h-5" />
                </div>
                <div>
                  <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.18em] text-[#8aa5d6]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8aa5d6]" />
                    <span>Intelligence Dossier</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white tabular-nums tracking-tight break-all mt-0.5">
                    {result.e164}
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {wallet && wallet.creditsRemaining > 0 && (
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#4d6fa9]/14 text-[#b7cceb] border border-[#8aa5d6]/25 flex items-center gap-1.5 tabular-nums">
                    <Coins className="w-3.5 h-3.5 text-[#8aa5d6]" />
                    {wallet.creditsRemaining} Credits Available
                  </span>
                )}
                <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#141519] text-[#b7cceb] border border-white/[0.1] flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6]" />
                  <span>Verified Line · {result.lineType}</span>
                </span>
              </div>
            </div>

            {paymentStatusMessage && (
              <div className="mx-5 sm:mx-8 mt-6 px-4 py-3 rounded-xl bg-[#4d6fa9]/12 border border-[#8aa5d6]/25 text-xs sm:text-sm text-[#c7daf5] flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                <span>{paymentStatusMessage}</span>
              </div>
            )}

            {/* Carrier & Risk Telemetry Row (Unlocked with Pass) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 p-5 sm:p-7 lg:px-8 border-b border-white/[0.07]">
              <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                  Carrier / Network
                </p>
                <p className={unlocked ? 'font-semibold text-white text-base leading-snug' : 'font-mono text-zinc-400 text-sm select-none blur-[3px]'}>
                  {unlocked ? result.carrier : '••••••••••••••'}
                </p>
              </div>

              <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2">
                <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                  Region / Country
                </p>
                <p className={unlocked ? 'font-semibold text-white text-base leading-snug' : 'font-mono text-zinc-400 text-sm select-none blur-[3px]'}>
                  {unlocked ? result.location : '••••••••••••'}
                </p>
              </div>

              <div className="bg-[#141519] p-4 sm:p-5 rounded-2xl border border-white/[0.07] flex flex-col justify-between gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                    Spam & Fraud Risk
                  </p>
                  <span className={unlocked ? ['text-xs font-semibold', riskTextTone].join(' ') : 'text-xs font-mono text-zinc-500'}>
                    {unlocked ? `${result.spamRisk} Risk` : 'Locked'}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden">
                  <div
                    className={['h-full rounded-full transition-all duration-700', unlocked ? riskBarTone : 'bg-zinc-700'].join(' ')}
                    style={{ width: unlocked ? riskBarWidth : '28%' }}
                  />
                </div>
              </div>
            </div>

            {/* Deep Telecom Forensics (Heavily Frosted & Redacted When Locked) */}
            <div className="p-5 sm:p-7 lg:px-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#8aa5d6]">
                    Social Media Profiles, Identity & Deep Telecom Forensics
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Publicly indexed social profiles (LinkedIn, Facebook, X, GitHub), associated identity records, carrier routing, and live reachability telemetry
                  </p>
                </div>
                <span
                  className={[
                    'px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider border inline-flex items-center gap-1.5',
                    unlocked
                      ? 'bg-[#4d6fa9]/16 border-[#8aa5d6]/30 text-[#b7cceb]'
                      : 'bg-[#141519] border-white/[0.1] text-zinc-300',
                  ].join(' ')}
                >
                  {unlocked ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6]" />
                  ) : (
                    <Lock className="w-3 h-3 text-[#d5be96]" />
                  )}
                  <span>{unlocked ? 'Forensics Unlocked' : 'Encrypted Preview'}</span>
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden">
                <div
                  aria-hidden={!unlocked}
                  className={[
                    'space-y-5 transition-all duration-500',
                    !unlocked
                      ? 'select-none blur-[16px] opacity-25 saturate-50 pointer-events-none scale-[0.99]'
                      : '',
                  ].join(' ')}
                >
                  {/* Identity & Social Media Footprint (People Data Labs) */}
                  {(() => {
                    const idp = (result as any)?.identityProfile;
                    const profiles = Array.isArray(idp?.profiles) ? idp.profiles : [];
                    const emails = Array.isArray(idp?.emails) ? idp.emails : [];

                    return (
                      <div className="rounded-2xl border border-[#8aa5d6]/25 bg-[#141519] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-[#9cb6e0]">
                            Identity & Social Media Footprint
                          </h4>
                          <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[#b7cceb]">
                            {!unlocked
                              ? 'Encrypted Identity Graph'
                              : idp?.matched
                              ? typeof idp.likelihood === 'number'
                                ? 'Match Confidence: ' + idp.likelihood + '/10'
                                : 'Identity Record Matched'
                              : 'No Public Social Match'}
                          </span>
                        </div>

                        {!unlocked ? (
                          <div className="space-y-3.5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                              {[
                                { net: 'LinkedIn', role: 'Professional Profile', status: 'Graph Indexed' },
                                { net: 'Facebook', role: 'Public Account', status: 'Graph Indexed' },
                                { net: 'Instagram', role: 'Social Profile', status: 'Graph Indexed' },
                                { net: 'X / Twitter', role: 'Social Handle', status: 'Graph Indexed' },
                                { net: 'TikTok', role: 'Creator Profile', status: 'Graph Indexed' },
                                { net: 'GitHub', role: 'Developer Profile', status: 'Graph Indexed' },
                              ].map((card) => (
                                <div
                                  key={card.net}
                                  className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]"
                                >
                                  <div className="flex items-center gap-2.5 min-w-0">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#4d6fa9]/45 to-white/10 border border-white/15 shrink-0" />
                                    <div className="min-w-0">
                                      <div className="text-xs font-semibold text-white truncate">{card.net}</div>
                                      <div className="font-mono text-[11px] text-zinc-400 truncate">
                                        @••••••• · {card.role}
                                      </div>
                                    </div>
                                  </div>
                                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[#b7cceb] shrink-0">
                                    {card.status}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {['YouTube', 'Reddit', 'Pinterest', 'Stack Overflow', 'Medium', 'Tumblr'].map(
                                (extra) => (
                                  <span
                                    key={extra}
                                    className="px-2.5 py-0.5 rounded-full text-[11px] bg-white/[0.03] border border-white/[0.07] text-zinc-400"
                                  >
                                    {extra}
                                  </span>
                                )
                              )}
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#4d6fa9]/18 border border-[#8aa5d6]/30 text-[#b7cceb]">
                                +10 More Networks
                              </span>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                              <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                                <span className="text-zinc-400 block text-[11px]">Associated Name</span>
                                <span className="font-semibold text-white mt-0.5 block">
                                  ••••••• •••••••
                                </span>
                              </div>
                              <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                                <span className="text-zinc-400 block text-[11px]">Role & Organization</span>
                                <span className="font-semibold text-white mt-0.5 block">
                                  ••••••••••••
                                </span>
                              </div>
                              <div className="p-2.5 rounded-xl bg-white/[0.025] border border-white/[0.05]">
                                <span className="text-zinc-400 block text-[11px]">Linked Emails</span>
                                <span className="font-semibold text-white mt-0.5 block">
                                  ••••••@••••••.com
                                </span>
                              </div>
                            </div>
                          </div>
                        ) : idp?.matched ? (
                          <div className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                                <span className="text-zinc-400 block">Associated Name</span>
                                <span className="font-semibold text-white text-sm mt-1 block">
                                  {idp.fullName || 'Not publicly listed'}
                                </span>
                              </div>
                              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                                <span className="text-zinc-400 block">Role & Organization</span>
                                <span className="font-semibold text-white text-sm mt-1 block">
                                  {[idp.jobTitle, idp.jobCompany].filter(Boolean).join(' - ') ||
                                    'Not publicly listed'}
                                </span>
                              </div>
                              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                                <span className="text-zinc-400 block">Reported Location</span>
                                <span className="font-semibold text-white text-sm mt-1 block">
                                  {idp.locationName || result.location}
                                </span>
                              </div>
                            </div>

                            {emails.length > 0 && (
                              <div className="space-y-1.5">
                                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                                  Associated Email Addresses
                                </span>
                                <div className="flex flex-wrap gap-2">
                                  {emails.map((email: string) => (
                                    <span
                                      key={email}
                                      className="font-mono text-xs px-3 py-1.5 rounded-lg bg-[#1b1d23] border border-white/[0.08] text-zinc-200"
                                    >
                                      {email}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="space-y-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 block">
                                Discovered Social & Public Profiles ({profiles.length})
                              </span>
                              {profiles.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                  {profiles.map((p: any) => (
                                    <a
                                      key={p.url}
                                      href={p.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#4d6fa9]/14 hover:bg-[#4d6fa9]/24 border border-[#8aa5d6]/30 text-xs font-semibold text-[#c7daf5] transition"
                                    >
                                      <span>{p.network}</span>
                                      {p.username && (
                                        <span className="text-zinc-400 font-normal">@{p.username}</span>
                                      )}
                                      <span aria-hidden="true">↗</span>
                                    </a>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-xs text-zinc-400">
                                  Identity record matched, but no public social media URLs are indexed for this line.
                                </p>
                              )}
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                            No public social media or workforce profiles are publicly indexed for{' '}
                            <span className="font-mono text-zinc-200">{result.e164}</span>. Disposable
                            VoIP numbers, prepaid SIMs, and private numbers often have no public identity graph.
                          </p>
                        )}
                      </div>
                    );
                  })()}

                  {/* Module 1: Overall Risk & Scam Verdict Banner */}
                  <div
                    className={[
                      'p-5 rounded-2xl border',
                      unlocked && result.spamRisk === 'High'
                        ? 'bg-rose-500/10 border-rose-500/30'
                        : unlocked && result.spamRisk === 'Medium'
                        ? 'bg-[#cfa058]/10 border-[#cfa058]/30'
                        : 'bg-[#4d6fa9]/10 border-[#8aa5d6]/25',
                    ].join(' ')}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                        1. Forensic Risk & Burner Verdict
                      </span>
                      <span
                        className={[
                          'text-xs font-bold px-2.5 py-0.5 rounded-full',
                          unlocked && result.spamRisk === 'High'
                            ? 'bg-rose-500/20 text-rose-300'
                            : unlocked && result.spamRisk === 'Medium'
                            ? 'bg-[#cfa058]/15 text-[#e6cca0]'
                            : 'bg-[#4d6fa9]/20 text-blue-300',
                        ].join(' ')}
                      >
                        {unlocked ? result.spamRisk + ' Anomaly Risk' : 'Encrypted Classification'}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base font-semibold text-white mt-2">
                      {unlocked
                        ? result.riskSummary || 'Telecom & routing profile analyzed.'
                        : 'Forensic burner classification and carrier trust verdict redacted until pass unlock.'}
                    </p>
                    {unlocked ? (
                      Array.isArray(result.redFlags) && result.redFlags.length > 0 && (
                        <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3">
                          {result.redFlags.map((flag: string, idx: number) => (
                            <li key={idx} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                              <span className="text-[#8aa5d6] font-bold mt-0.5">•</span>
                              <span>{flag}</span>
                            </li>
                          ))}
                        </ul>
                      )
                    ) : (
                      <ul className="mt-3 space-y-1.5 border-t border-white/[0.08] pt-3">
                        <li className="text-xs sm:text-sm text-slate-300">
                          • Non-fixed VoIP and wholesale virtual gateway routing audit redacted
                        </li>
                        <li className="text-xs sm:text-sm text-slate-300">
                          • Prepaid carrier billing status and live reachability profile redacted
                        </li>
                      </ul>
                    )}
                  </div>

                  {/* Module 2 & 3: Line Forensics + Live Line Activity Score */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-3.5">
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#8aa5d6]">
                          2. Line & Burner VoIP Forensics
                        </h4>
                        <span className="text-[11px] text-zinc-400">Carrier Intel</span>
                      </div>

                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Line Classification</span>
                        <span className="font-semibold text-white">
                          {unlocked ? result.lineType : '••••••••••••'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Virtual / Non-Fixed VoIP</span>
                        <span
                          className={[
                            'font-semibold',
                            !unlocked
                              ? 'text-zinc-300'
                              : result.isNonFixedVoip
                              ? 'text-rose-400'
                              : result.isVoip
                              ? 'text-[#dfc087]'
                              : 'text-[#8aa5d6]',
                          ].join(' ')}
                        >
                          {!unlocked
                            ? '••••••••••••'
                            : result.isNonFixedVoip
                            ? 'Yes (App / Virtual Burner)'
                            : result.isVoip
                            ? 'Fixed VoIP (Wireline/Cloud)'
                            : 'No (Physical Telecom Line)'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Prepaid Billing Status</span>
                        <span className="font-semibold text-white">
                          {!unlocked
                            ? '••••••••••••'
                            : result.isPrepaid === true
                            ? 'Prepaid Line'
                            : result.isPrepaid === false
                            ? 'Postpaid / Contract Carrier'
                            : 'Not Disclosed by Carrier'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Underlying Carrier</span>
                        <span className="font-semibold text-white">
                          {unlocked ? result.carrier : '••••••••••••'}
                        </span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-3.5">
                      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-[#8aa5d6]">
                          3. Live Line Activity & Reachability
                        </h4>
                        <span className="text-[11px] font-semibold text-zinc-300 tabular-nums">
                          {!unlocked
                            ? 'Score: •• / 100'
                            : typeof result.activityScore === 'number'
                            ? 'Score: ' + result.activityScore + ' / 100'
                            : 'Network Status'}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs text-zinc-400 mb-1.5">
                          <span>Telecom Activity Index</span>
                          <span className="font-semibold text-white">
                            {!unlocked
                              ? '••%'
                              : typeof result.activityScore === 'number'
                              ? result.activityScore + '%'
                              : 'Verified'}
                          </span>
                        </div>
                        <div className="w-full h-2.5 rounded-full bg-white/[0.07] overflow-hidden">
                          <div
                            className={[
                              'h-full rounded-full transition-all',
                              !unlocked
                                ? 'bg-[#5c7cb0]'
                                : typeof result.activityScore === 'number' && result.activityScore <= 30
                                ? 'bg-rose-400'
                                : typeof result.activityScore === 'number' && result.activityScore < 70
                                ? 'bg-[#cfa058]'
                                : 'bg-[#8aa5d6]',
                            ].join(' ')}
                            style={{
                              width:
                                (unlocked
                                  ? typeof result.activityScore === 'number'
                                    ? Math.max(8, Math.min(100, result.activityScore))
                                    : 82
                                  : 64) + '%',
                            }}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Connection State</span>
                        <span className="font-semibold text-white text-right">
                          {unlocked ? result.activityStatus || 'Active Carrier Assignment' : '••••••••••••'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Numbering Plan Valid</span>
                        <span className="font-semibold text-[#8aa5d6]">
                          {!unlocked
                            ? '••••••••'
                            : result.isValid !== false
                            ? 'Valid & Assignable'
                            : 'Invalid'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm gap-3">
                        <span className="text-zinc-400">Telemetry Source</span>
                        <span className="font-semibold text-slate-200 uppercase">
                          {!unlocked
                            ? '••••••••••••'
                            : result.dataSource === 'trestle'
                            ? 'Trestle Phone Intelligence'
                            : 'Global Telecom Registry'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Module 4: International Numbering & Safety Audit */}
                  <div className="rounded-2xl border border-white/[0.07] bg-[#141519] p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">
                        4. International Numbering & Safety Audit
                      </h4>
                      <span className="text-[11px] text-zinc-400">E.164 & Hygiene</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <span className="text-zinc-400 block">E.164 Canonical</span>
                        <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                          {unlocked ? result.e164 : '+•• ••• ••• ••••'}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <span className="text-zinc-400 block">International Dialing</span>
                        <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                          {unlocked ? result.internationalFormat || result.e164 : '+•• •••• ••••••'}
                        </span>
                      </div>
                      <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                        <span className="text-zinc-400 block">National / Local Format</span>
                        <span className="font-mono font-semibold text-white mt-1 block tabular-nums">
                          {unlocked ? result.nationalFormat || result.e164 : '•••• ••••••'}
                        </span>
                      </div>
                    </div>

                    {unlocked && Array.isArray(result.safetyGuidance) && result.safetyGuidance.length > 0 && (
                      <div className="pt-2 border-t border-white/[0.06]">
                        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                          Recommended Verification Steps
                        </p>
                        <ul className="space-y-1.5">
                          {result.safetyGuidance.map((tip: string, idx: number) => (
                            <li key={idx} className="text-xs sm:text-sm text-zinc-300 flex items-start gap-2">
                              <CheckCircle2 className="w-4 h-4 text-[#8aa5d6] shrink-0 mt-0.5" />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Floating Frosted Security Vault Overlay */}
                {!unlocked && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center p-4 sm:p-6 bg-gradient-to-b from-[#141519]/45 via-[#141519]/75 to-[#141519]/92">
                    <div className="w-full max-w-md rounded-2xl bg-[#181a21]/95 backdrop-blur-xl border border-[#8aa5d6]/30 p-5 sm:p-6 text-center shadow-[0_24px_70px_-16px_rgba(0,0,0,0.92)] space-y-4">
                      <div className="mx-auto w-12 h-12 rounded-2xl bg-[#4d6fa9]/18 border border-[#8aa5d6]/35 flex items-center justify-center text-[#9cb6e0]">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/15 border border-[#8aa5d6]/25 text-[10px] font-mono uppercase tracking-[0.16em] text-[#9cb6e0]">
                          5 Forensic & Identity Modules Locked
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                          Deep Telemetry Redacted
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                          Unlock this dossier to reveal matched social media profiles, associated name & emails, VoIP burner verdict, and live reachability score for{' '}
                          <span className="font-mono text-zinc-200 tabular-nums">{result.e164}</span>.
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-left text-[11px] text-zinc-300 pt-1">
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                          <span className="truncate">VoIP Burner Verdict</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                          <span className="truncate">Activity Score (0–100)</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                          <span className="truncate">Prepaid & Routing</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#141519] border border-white/[0.06]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                          <span className="truncate">Name & Social Profiles</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          const el = document.getElementById('unlock-pass-panel');
                          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        }}
                        className="numora-premium-btn w-full py-3 px-4 rounded-xl text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-[#e6cfa4]" />
                        <span>
                          {hasCreditForCurrentNumber
                            ? 'Unlock Instantly with 1 Credit Below'
                            : 'Select One-Time Pass Below'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {!unlocked && (
                <div
                  id="unlock-pass-panel"
                  className="p-5 sm:p-6 lg:p-8 rounded-2xl bg-[#16181e] border border-white/[0.1] space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 text-left border-b border-white/[0.07] pb-5">
                    <div className="flex items-start gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#4d6fa9]/16 border border-[#8aa5d6]/28 text-[#9cb6e0] flex items-center justify-center shrink-0 mt-0.5">
                        <Lock className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-[#8aa5d6]">
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>One-Time Pass Selection · No Recurring Billing</span>
                        </div>
                        <h4 className="text-xl sm:text-2xl font-bold text-white mt-1">
                          Select a Pass to Reveal Dossier for{' '}
                          <span className="text-[#8aa5d6] tabular-nums">{result.e164}</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-zinc-400 mt-1">
                          Unlock matched public social media profiles, associated identity details, and full VoIP forensics immediately, plus extra credits for future lookups.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-300 bg-[#141519] border border-white/[0.08] px-3.5 py-2 rounded-xl shrink-0">
                      <ShieldCheck className="w-4 h-4 text-[#8aa5d6] shrink-0" />
                      <span>Instant Unblur · Paddle Secured</span>
                    </div>
                  </div>

                  {/* Active Pass Credit Banner */}
                  {hasCreditForCurrentNumber && wallet && (
                    <div className="p-4 rounded-2xl bg-[#4d6fa9]/12 border border-[#8aa5d6]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-left">
                        <p className="text-sm font-bold text-[#c7daf5]">
                          Active Pass Detected: {wallet.planLabel} ({wallet.creditsRemaining}{' '}
                          credits remaining)
                        </p>
                        <p className="text-xs text-zinc-300 mt-0.5">
                          Reveal {result.e164} right now with 1 credit (no payment modal needed).
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={verifyingPayment}
                        onClick={handleUseCreditUnlock}
                        className="liquid-glass-blue px-5 py-2.5 rounded-xl text-white font-semibold text-xs sm:text-sm cursor-pointer shrink-0 disabled:opacity-50"
                      >
                        {verifyingPayment ? 'Unlocking...' : 'Unlock with 1 Credit'}
                      </button>
                    </div>
                  )}

                  {/* Side-by-Side Pass Cards */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-left">
                    {/* Standard Pass ($7.95 · 4 Credits) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPlan('single')}
                      onKeyDown={(e) => e.key === 'Enter' && setSelectedPlan('single')}
                      className={[
                        'rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer',
                        selectedPlan === 'single'
                          ? 'bg-[#1b1e27] border-[#8aa5d6]/50 shadow-lg shadow-black/50'
                          : 'bg-[#141519] border-white/[0.08] hover:border-white/[0.18]',
                      ].join(' ')}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-300">
                            Standard Pass
                          </span>
                          <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/[0.06] text-zinc-300 border border-white/[0.08] tabular-nums">
                            ~$1.99 / lookup
                          </span>
                        </div>

                        <div className="mt-3 flex items-baseline gap-2.5">
                          <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                            $7.95
                          </span>
                          <span className="text-xs font-semibold text-[#8aa5d6]">
                            one-time · 4 full credits
                          </span>
                        </div>

                        <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                          Ideal for checking a couple of unknown callers, texts, or profiles with
                          zero recurring charges.
                        </p>

                        <ul className="mt-4 space-y-2 text-xs text-zinc-300 border-t border-white/[0.06] pt-4">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>Unlocks {result.e164} + 3 extra report credits</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>Public social media profiles, associated name & linked emails</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>Never auto-renews into a monthly bill</span>
                          </li>
                        </ul>
                      </div>

                      <button
                        type="button"
                        disabled={checkoutOpening !== null || verifyingPayment}
                        onClick={(e) => {
                          e.stopPropagation();
                          openPaddleCheckout('single');
                        }}
                        className={[
                          'mt-6 w-full py-3.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50',
                          selectedPlan === 'single'
                            ? 'liquid-glass-blue text-white'
                            : 'liquid-glass-pill text-zinc-200 hover:text-white',
                        ].join(' ')}
                      >
                        <Lock className="w-4 h-4" />
                        <span>
                          {checkoutOpening === 'single'
                            ? 'Opening Secure Checkout...'
                            : 'Unlock Now · Standard ($7.95)'}
                        </span>
                      </button>
                    </div>

                    {/* Premium Pass ($15.95 · 12 Credits) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPlan('pro')}
                      onKeyDown={(e) => e.key === 'Enter' && setSelectedPlan('pro')}
                      className={[
                        'relative rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between cursor-pointer',
                        selectedPlan === 'pro'
                          ? 'bg-[#1b1f2b] border-[#8aa5d6]/55 shadow-xl shadow-black/60'
                          : 'bg-[#141519] border-white/[0.08] hover:border-white/[0.18]',
                      ].join(' ')}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#9cb6e0]">
                          Premium Pass
                        </span>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#4d6fa9]/16 text-[#c7daf5] border border-[#8aa5d6]/30 tabular-nums">
                          Best Value · $1.33 / lookup
                        </span>
                      </div>

                      <div>
                        <div className="mt-3 flex items-baseline gap-2.5">
                          <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                            $15.95
                          </span>
                          <span className="text-xs font-semibold text-[#8aa5d6]">
                            one-time · 12 full credits
                          </span>
                        </div>

                        <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                          Save 33% per report vs. Standard Pass. Built for dating checks, marketplace
                          vetting, and ongoing number screening.
                        </p>

                        <ul className="mt-4 space-y-2 text-xs text-slate-200 border-t border-white/[0.08] pt-4">
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>Unlocks {result.e164} + 11 extra report credits</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>3x more lookups for only $8.00 more</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#8aa5d6] shrink-0" />
                            <span>Public social media profiles, full VoIP forensics & instant reveal</span>
                          </li>
                        </ul>
                      </div>

                      <button
                        type="button"
                        disabled={checkoutOpening !== null || verifyingPayment}
                        onClick={(e) => {
                          e.stopPropagation();
                          openPaddleCheckout('pro');
                        }}
                        className="mt-6 numora-premium-btn w-full py-3.5 px-4 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                      >
                        <Sparkles className="w-4 h-4 text-[#e6cfa4]" />
                        <span>
                          {checkoutOpening === 'pro'
                            ? 'Opening Secure Checkout...'
                            : verifyingPayment
                            ? 'Verifying Payment...'
                            : 'Unlock Now · Premium ($15.95)'}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Quick Comparison Strip */}
                  <div className="rounded-xl bg-[#141519] border border-white/[0.07] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-400">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
                      <span>
                        <strong className="text-slate-200">Standard ($7.95):</strong> 4 credits (~$1.99 each)
                      </span>
                      <span>
                        <strong className="text-[#9cb6e0]">Premium ($15.95):</strong> 12 credits (~$1.33 each · 33% lower cost per lookup)
                      </span>
                    </div>
                    <span className="text-zinc-400">Single charge via Paddle · No subscription</span>
                  </div>
                </div>
              )}
            </div>
          </div>
          );
        })()}

        <div className="relative mt-16 z-30"><DetectionMarquee /></div>
        <TelemetryRadarBento />
        <AppleFeatureShowcase />

        <section id="forensics" className="relative mt-24 space-y-8 animate-fade-up-1 z-30">
          <div className="rounded-3xl apple-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-6 sm:p-8 space-y-2.5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8aa5d6]">
                Telecom Hardware Intelligence
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                Live carrier switching & E.164 line forensics
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every query resolves active network routing, ported carrier ownership, and virtual VoIP cloud gateways directly in your browser.
              </p>
            </div>
            <div className="lg:col-span-6 relative aspect-[16/9] w-full overflow-hidden bg-[#141519]">
              <img
                src="/images/carrier-chip.jpg"
                alt="Precision milled anodized titanium telecom microchip on obsidian"
                className="w-full h-full object-cover"
              />
              </div>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8aa5d6]">
                Telecom Forensics · Signal Breakdown
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                What Can NumoraLookup Reveal About a Phone Number?
              </h2>
              <p className="text-sm sm:text-base text-zinc-400 mt-2.5 leading-relaxed">
                Every phone number leaves carrier, routing, and public online signals. NumoraLookup organizes matched social media profiles, associated identity clues, VoIP status, and risk indicators into one clean dossier before you reply.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white/[0.03] border border-white/[0.08] self-start numora-card">
              {[
                { key: 'all', label: 'All Signals' },
                { key: 'carrier', label: 'Carrier & Line' },
                { key: 'risk', label: 'Risk & VoIP' },
                { key: 'identity', label: 'Subscriber & Context' },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setForensicsFilter(tab.key as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    forensicsFilter === tab.key
                      ? 'liquid-glass-blue text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <div
                  key={mod.id}
                  className="rounded-3xl bg-[#1b1d23]/80 border border-white/[0.08] apple-card hover:border-white/[0.16] p-6 flex flex-col justify-between transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-bold tracking-wider text-[#8aa5d6] uppercase">
                        {mod.tag}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-[#8aa5d6] numora-card">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white">{mod.title}</h3>
                    <p className="text-xs font-medium text-[#8aa5d6]/90 mt-1">{mod.subtitle}</p>
                    <p className="text-sm text-zinc-400 mt-3 leading-relaxed">{mod.description}</p>

                    {mod.pills && (
                      <div className="flex flex-wrap gap-1.5 mt-4">
                        {mod.pills.map((pill) => (
                          <span
                            key={pill}
                            className="text-[11px] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-zinc-300"
                          >
                            {pill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-2">
                    {mod.specs.map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between text-xs gap-2">
                        <span className="text-zinc-500">{k}</span>
                        <span className="font-medium text-slate-200 text-right">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="relative mt-24 space-y-8 animate-fade-up-1 z-30">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8aa5d6]">
                Everyday Investigations
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mt-2">
                Who Uses NumoraLookup?
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Built for people who want fast carrier, line-type, and risk context before calling back,
              messaging, or sharing personal details.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {USE_CASES.map((u) => (
              <button
                key={u.id}
                type="button"
                onClick={() => setActiveUseCase(u.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  activeUseCase === u.id
                    ? 'bg-[#4d6fa9]/15 border-[#8aa5d6]/40 text-blue-200'
                    : 'bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white'
                }`}
              >
                {u.label}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#1b1d23]/90 border border-white/[0.09] apple-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-xl">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4d6fa9]/10 border border-[#8aa5d6]/20 text-blue-300 text-xs font-semibold">
                {React.createElement(currentUseCase.icon, { className: 'w-3.5 h-3.5' })}
                <span>{currentUseCase.badge}</span>
              </div>
              <h3 className="text-2xl font-bold text-white">{currentUseCase.title}</h3>
              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {currentUseCase.description}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#141519]/80 border border-white/[0.07] p-5 space-y-3 numora-card">
              {currentUseCase.points.map(([label, val]) => (
                <div
                  key={label}
                  className="flex items-center justify-between text-xs sm:text-sm py-1.5 border-b last:border-b-0 border-white/[0.06]"
                >
                  <span className="text-zinc-400">{label}</span>
                  <span className="font-semibold text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>

          
        </section>
      
        <section className="relative mt-16 z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="group rounded-3xl apple-card overflow-hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141519]">
                <img
                  src="/images/device-verify.jpg"
                  alt="Smoked glass smartphone verification ring on matte obsidian"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition duration-700 ease-out"
                />
                </div>
              <div className="p-6 relative z-10 border-t border-white/[0.06]">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8aa5d6]">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Dating & Marketplace Safety
                </div>
                <h3 className="text-xl font-semibold text-white mt-2">
                  Verify unknown numbers before sharing personal details
                </h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  Check whether a new match, buyer, or recruiter links to real public social media profiles and a physical mobile carrier—or an anonymous disposable VoIP app.
                </p>
              </div>
            </div>

            <div className="group rounded-3xl apple-card overflow-hidden">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141519]">
                <img
                  src="/images/optout-vault.jpg"
                  alt="Brushed titanium and frosted glass privacy vault dial on obsidian"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition duration-700 ease-out"
                />
                </div>
              <div className="p-6 relative z-10 border-t border-white/[0.06]">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#8aa5d6]">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                  Privacy & Opt-Out Control
                </div>
                <h3 className="text-xl font-semibold text-white mt-2">
                  Strict non-FCRA boundaries with instant self-serve suppression
                </h3>
                <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
                  NumoraLookup never alerts the person you look up, and anyone can remove their number from lookup responses in seconds.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      
      <div className="relative z-0"><SeoHomeSections /></div>
      <SiteFooter />
    </div>
  );
}




