export const FEE_COLUMNS = [
  { key: 'preschool', label: 'Pre-School', sublabel: 'PG – PP2' },
  { key: 'lower', label: 'Lower', sublabel: 'Grade 1 – 3' },
  { key: 'upper', label: 'Upper', sublabel: 'Grade 4 & 5' },
  { key: 'grade6', label: 'Grade 6', sublabel: '' },
  { key: 'junior', label: 'Junior School', sublabel: 'Grade 7 & 8' },
  { key: 'grade9', label: 'Grade 9', sublabel: '' },
] as const;

export type FeeColumnKey = (typeof FEE_COLUMNS)[number]['key'];

export interface FeeLineItem {
  item: string;
  values: Record<FeeColumnKey, string>;
}

export interface TransportTier {
  amountKsh: string;
  areas: string;
}

export const FEE_STRUCTURE_2027 = {
  pdfPath: '/api/fee-structure-pdf',
  pdfStaticPath: '/assets/aistudio/RMA_Fee_Structures_2027_final_2_2922a24c.pdf',
  academicYear: '2027 Academic Year',
  postalAddress: 'P.O. Box 234-40500, Nyamira',
  dayScholars: {
    title: "Day Scholars' Fee Structure",
    intro:
      'From Playgroup to Grade 8, day scholars follow the Competency Based Education (CBE) curriculum in a caring setting that builds skill, character and confidence, with breakfast and lunch served at school. Grade 9 is Boarding only.',
    transportNote:
      'Transport is charged separately by route — see the School Transport tab.',
    rows: [
      {
        item: 'Tuition Fee',
        values: {
          preschool: '10,000',
          lower: '10,500',
          upper: '11,500',
          grade6: '12,500',
          junior: '13,500',
          grade9: 'Boarding only',
        },
      },
      {
        item: 'Meals (Breakfast & Lunch)',
        values: {
          preschool: '4,500',
          lower: '4,500',
          upper: '4,500',
          grade6: '4,500',
          junior: '4,500',
          grade9: 'Boarding only',
        },
      },
      {
        item: 'Assessments, CBE Projects & ICT',
        values: {
          preschool: '1,000',
          lower: '1,000',
          upper: '1,000',
          grade6: '1,000',
          junior: '1,000',
          grade9: 'Boarding only',
        },
      },
      {
        item: 'Extra Mile Work',
        values: {
          preschool: 'N/A',
          lower: 'N/A',
          upper: 'N/A',
          grade6: '1,000',
          junior: '1,500',
          grade9: 'Boarding only',
        },
      },
    ] as FeeLineItem[],
    totals: {
      preschool: '15,500',
      lower: '16,000',
      upper: '17,000',
      grade6: '19,000',
      junior: '20,500',
      grade9: 'Boarding only',
    } as Record<FeeColumnKey, string>,
  },
  boarders: {
    title: "Boarders' Fee Structure",
    intro:
      'Boarding is open from Playgroup to Grade 9 under the Competency Based Education (CBE) curriculum, offering daily routines, supervised study, balanced meals, and attentive care.',
    rows: [
      {
        item: 'Tuition & Boarding',
        values: {
          preschool: '24,500',
          lower: '24,500',
          upper: '25,000',
          grade6: '25,500',
          junior: '25,500',
          grade9: '25,500',
        },
      },
      {
        item: 'Milk Programme',
        values: {
          preschool: '1,500',
          lower: '1,500',
          upper: '1,500',
          grade6: '1,500',
          junior: '1,500',
          grade9: '1,500',
        },
      },
      {
        item: 'Assessments, CBE Projects & ICT',
        values: {
          preschool: '1,000',
          lower: '1,000',
          upper: '1,000',
          grade6: '1,000',
          junior: '1,000',
          grade9: '1,000',
        },
      },
      {
        item: 'Laundry Programme',
        values: {
          preschool: '2,000',
          lower: '2,000',
          upper: '2,000',
          grade6: 'N/A',
          junior: 'N/A',
          grade9: 'N/A',
        },
      },
      {
        item: 'Medical Fee',
        values: {
          preschool: '500',
          lower: '500',
          upper: '500',
          grade6: '500',
          junior: '500',
          grade9: '500',
        },
      },
      {
        item: 'Extra Mile Work',
        values: {
          preschool: 'N/A',
          lower: 'N/A',
          upper: 'N/A',
          grade6: '1,000',
          junior: '1,500',
          grade9: '2,000',
        },
      },
    ] as FeeLineItem[],
    totals: {
      preschool: '29,500',
      lower: '29,500',
      upper: '30,000',
      grade6: '29,500',
      junior: '30,000',
      grade9: '30,500',
    } as Record<FeeColumnKey, string>,
  },
  otherCharges: [
    {
      item: 'One ream of photocopying paper (strictly Paper One)',
      appliesTo: 'All learners',
      amount: '1 ream',
    },
    {
      item: 'Co-curricular / out-of-class / enrichment activities',
      appliesTo: 'Grade 1 – 9',
      amount: 'KSh 1,000 (Terms 1 & 2 only)',
    },
    {
      item: "School pupils' diary",
      appliesTo: 'Pre-School & Lower Primary',
      amount: 'KSh 200',
    },
    {
      item: 'Admission fee',
      appliesTo: 'New admissions only',
      amount: 'KSh 2,000',
    },
    {
      item: 'Entry assessment / interview',
      appliesTo: 'Aspiring admissions',
      amount: 'KSh 1,000',
    },
    {
      item: 'School annual tours',
      appliesTo: 'All from PG–G9',
      amount: 'Varies',
    },
  ],
  transport: {
    intro:
      'School transport covers Nyamira and Kisii Counties and surrounding areas on a fixed morning and evening timetable. Charges are per term according to pick-up / drop-off zone.',
    tiers: [
      { amountKsh: '2,500', areas: 'Konate, Bosose, Sironga' },
      {
        amountKsh: '3,600',
        areas:
          'Bwomboga (Kinara Hos.), Gesore Junction, Nami, Geseneno, Tente, Bondeni, Ikobe, Nyabirorwe, Boindaje',
      },
      {
        amountKsh: '4,500',
        areas:
          'Nyamira, Marindi, Ibucha, Kebirigo, Tinga, Nyachururu, Gesiaga, Nyakemincha, Ramba, Makairo, Nyaigwa, Bosiango, Rirumi Borabu Hotel',
      },
      {
        amountKsh: '5,000',
        areas:
          'Rangenyo, Egesieri, Nyabite, Nyaikuro, Nyakeore, Bobembe, Etono, Mabundu, Kegogi Ya Bosiango, Nyagitii, Nyankanda Nyageita, Nyangoso Kenyerere, Kuura, Kerobe, Bomondo, Kenyambi, Gucha, Nyabomite',
      },
      {
        amountKsh: '5,500',
        areas:
          'Nyaramba, Yaya Centre, Maagonga, Nyangoge, Isicha, Getiesi, Nyameru, Kianyabongere, Gianchore, Nyabioto, Bridge Point, Kiambere, Nyachogochogo, Nyangoso A Pump',
      },
      {
        amountKsh: '6,000',
        areas:
          'Endiba, Eronge, Kiabonyoru, Kegogi, Amatierio, Engenta, Egentubi, Nyabikomu, Getengereirie, Kenyenya, Enkinda, Biego, Nyamatimbo, Riamaranga, Omosocho, Morako, Omogute, Nyamatoki Nyankongo',
      },
      { amountKsh: '6,700', areas: 'Ndurumo, Kerema, Nyagware, Nyantembe' },
      {
        amountKsh: '7,500',
        areas:
          'Ekerenyo, Manga, Kemera, Nyamaiya, Itibo Boys, Manga Isecha, Manga Enamba',
      },
      {
        amountKsh: '8,000',
        areas: 'Bondeka, Mabariri, Ntana, Metobo, Gamba Isecha, Manga Nyaisa',
      },
      {
        amountKsh: '8,500',
        areas:
          'Obwari, Kiemuma, Nyamusi, Ikonge, Kenguso Omogonchoro, Mote Momwamu, Miruka',
      },
      {
        amountKsh: '10,000',
        areas: 'Kisii Town, Jogoo, Getare, Embonga, Omosasa, Magombo, Gesima',
      },
      { amountKsh: '12,000', areas: 'Menyinkwa, Nyanchwa, Kisii Mlimani' },
    ] as TransportTier[],
  },
  paymentGuidelines: [
    'All fees must be paid to the school bank accounts only — through the Paybill numbers or by direct bank deposit below. Cash paid to individual M-Pesa accounts or cash at hand is highly prohibited.',
    "Each child must pay at least 75% of the term's fees on or before the opening day of every term.",
    'The 25% balance must be cleared by the end of the opening month of the term.',
  ],
  uniformNote:
    'NB: All pieces of school uniform are available in school at market rates.',
  mpesaAccounts: [
    { channel: 'Co-operative Bank', paybill: '400222', account: "481518#Child's name" },
    { channel: 'Equity Bank', paybill: '247247', account: "294473#Child's name" },
    { channel: 'KCB', paybill: '522123', account: "52257K Child's name" },
    { channel: 'Family Bank', paybill: '222111', account: "177647#Child's name" },
    { channel: 'Uniform (Co-op)', paybill: '400222', account: "1908611#Child's name" },
    { channel: 'Uniform family (FB)', paybill: '222111', account: "180324# Child's name" },
  ],
  bankAccounts: [
    { bank: 'Equity Bank', accountNo: '0520269824674' },
    { bank: 'Co-operative Bank', accountNo: '01109349302700' },
    { bank: 'KCB', accountNo: '1288827148' },
    { bank: 'Family Bank', accountNo: '026000032396' },
  ],
} as const;
