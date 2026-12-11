/**
 * ============================================================================
 * THE ROYAL WEDDING EDIT — CLIENT CONFIGURATION FILE
 * Crafted by Kaamanti Enterprises
 * ============================================================================
 *
 * Edit ONLY this file to customize names, parents, dates, venue, colours,
 * photography/video paths, ceremony schedules, RSVP WhatsApp integration,
 * and background music for any future client wedding.
 *
 * NOTE: All names, families, dates, ceremonies, and venue details currently
 * configured below are FICTIONAL DEMONSTRATION SAMPLE DETAILS.
 */

export type LanguageCode = 'en' | 'mr';

export interface BilingualText {
  en: string;
  mr: string;
}

export interface CeremonyConfig {
  id: 'mata-pujan' | 'mehendi' | 'haldi' | 'sangeet' | 'wedding' | 'reception';
  name: BilingualText;
  subtitle: BilingualText;
  dateISO: string; // YYYY-MM-DD in Asia/Kolkata
  startTime: string; // HH:MM:SS (24-hr IST)
  endTime: string; // HH:MM:SS (24-hr IST)
  dateDisplay: BilingualText;
  timeDisplay: BilingualText;
  muhuratNote?: BilingualText;
  venue: BilingualText;
  description: BilingualText;
  dressCode: BilingualText;
  swatch: {
    primaryHex: string;
    secondaryHex: string;
    label: BilingualText;
  };
  mood: 'ivory-brass' | 'emerald-silk' | 'marigold-sun' | 'burgundy-twilight' | 'royal-mandap' | 'champagne-evening';
  image: string;
  video?: string | null;
  alt: BilingualText;
}

export interface StoryMilestone {
  id: string;
  dateLabel: BilingualText;
  title: BilingualText;
  narrative: BilingualText;
  image: string;
  alt: BilingualText;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: BilingualText;
  alt: BilingualText;
  aspect: 'portrait' | 'landscape';
  tiltDeg: number;
}

export interface WeddingConfig {
  demo: {
    isDemo: boolean;
    brandName: string;
    studioName: string;
    shortBadge: BilingualText;
    disclaimer: BilingualText;
  };
  theme: {
    burgundy: string;
    burgundyDeep: string;
    gold: string;
    goldLight: string;
    ivory: string;
    champagne: string;
    emerald: string;
    ink: string;
    velvetTexture: string;
  };
  monogram: {
    initials: [string, string];
    label: string;
  };
  couple: {
    bride: {
      firstName: BilingualText;
      fullName: BilingualText;
      parentsIntro: BilingualText;
      parents: BilingualText;
      blurb: BilingualText;
      portrait: string;
      portraitAlt: BilingualText;
    };
    groom: {
      firstName: BilingualText;
      fullName: BilingualText;
      parentsIntro: BilingualText;
      parents: BilingualText;
      blurb: BilingualText;
      portrait: string;
      portraitAlt: BilingualText;
    };
    familiesSignOff: BilingualText;
  };
  wedding: {
    timezone: 'Asia/Kolkata';
    dateISO: string;
    muhuratTime: string;
    ceremonyStartTime: string;
    ceremonyEndTime: string;
    dateDisplay: BilingualText;
    ceremonyWindowDisplay: BilingualText;
    muhuratDisplay: BilingualText;
    muhuratInvitationLine: string;
  };
  openingMarathiLines: {
    invocation: string;
    subheading: string;
    stanza: string[];
    coupleLine: string;
    connectorWord: string;
    invitationLine: string[];
  };
  scenes: {
    envelope: {
      closedImage: string;
      openingVideo: string;
      closedAlt: BilingualText;
      awaitingText: BilingualText;
      tapPrompt: BilingualText;
      skipLabel: BilingualText;
      reducedMotionEnter: BilingualText;
    };
    invitation: {
      paperImage: string;
      paperAlt: BilingualText;
      continuePrompt: BilingualText;
    };
    blessings: {
      ganpatiImage: string;
      ganpatiAlt: BilingualText;
      invocation: string;
      shlokaLines: [string, string];
      shlokaMeaning: BilingualText;
    };
    hero: {
      headline: BilingualText;
      tagline: BilingualText;
      dateLine: BilingualText;
      heroImage: string;
      heroVideo?: string | null;
      heroAlt: BilingualText;
    };
    closing: {
      image: string;
      imageAlt: BilingualText;
      marathiBlessing: [string, string];
      englishBlessing: string;
      withLove: BilingualText;
    };
  };
  loveStory: StoryMilestone[];
  ceremonies: CeremonyConfig[];
  gallery: GalleryPhoto[];
  venue: {
    isFictionalDemoVenue: boolean;
    name: BilingualText;
    city: BilingualText;
    image: string;
    imageAlt: BilingualText;
    description: BilingualText;
    /** Set a real client street address to enable map/directions UI */
    verifiedAddress: string | null;
    /** Set an approved Google Maps URL when verifiedAddress is configured */
    googleMapsUrl: string | null;
    demoUnavailableNotice: BilingualText;
  };
  rsvp: {
    /** Set digits with country code (e.g. '9198XXXXXXXX') for WhatsApp RSVP; leave null for Demo Preview mode */
    whatsappNumber: string | null;
    maxGuests: number;
    deadlineDisplay: BilingualText;
    demoNotice: BilingualText;
  };
  audio: {
    src: string;
    title: BilingualText;
    composerNote: BilingualText;
  };
}

export const weddingConfig: WeddingConfig = {
  demo: {
    isDemo: true,
    brandName: 'The Royal Wedding Edit',
    studioName: 'Kaamanti Enterprises',
    shortBadge: {
      en: 'Fictional Demo Showcase • Customisable Client Edition',
      mr: 'प्रात्यक्षिक नमुना आवृत्ती • सानुकूलित करता येणारी रचना',
    },
    disclaimer: {
      en: 'All couple names, family details, ceremonies, dates, and venue shown here are fictional demonstration details created for The Royal Wedding Edit by Kaamanti Enterprises.',
      mr: 'येथे दर्शविलेली सर्व नावे, कुटुंब तपशील, तारखा आणि स्थळ हे केवळ काल्पनिक प्रात्यक्षिक नमुना तपशील आहेत.',
    },
  },
  theme: {
    burgundy: '#650D24',
    burgundyDeep: '#3E0615',
    gold: '#B9975B',
    goldLight: '#D5B883',
    ivory: '#FAF5E9',
    champagne: '#E8D8B8',
    emerald: '#234C3C',
    ink: '#2B171B',
    velvetTexture: '/assets/wedding/velvet-texture.webp',
  },
  monogram: {
    initials: ['S', 'A'],
    label: 'S & A',
  },
  couple: {
    bride: {
      firstName: { en: 'Sanika', mr: 'सानिका' },
      fullName: { en: 'Sanika Rajesh Kulkarni', mr: 'चि. सौ. का. सानिका राजेश कुलकर्णी' },
      parentsIntro: { en: 'Beloved daughter of', mr: 'सौ. सुनिता आणि श्री. राजेश श्रीधर कुलकर्णी यांची कन्या' },
      parents: {
        en: 'Mrs. Sunita Rajesh Kulkarni & Mr. Rajesh Shridhar Kulkarni',
        mr: 'श्रीमती सुनिता राजेश कुलकर्णी आणि श्री. राजेश श्रीधर कुलकर्णी',
      },
      blurb: {
        en: 'Rooted in grace, classical melodies, and quiet warmth that turns every gathering into home.',
        mr: 'संस्कार, मधुर संगीत आणि प्रेमळ स्वभावाची सुंदर गुंफण.',
      },
      portrait: '/assets/wedding/bride-portrait.webp',
      portraitAlt: {
        en: 'Bride Sanika in an emerald-green Paithani saree with pearl Maharashtrian nath and jasmine flowers',
        mr: 'हिरव्या पैठणी साडीत नथ आणि मोगऱ्याच्या गजऱ्यासह वधू सानिका',
      },
    },
    groom: {
      firstName: { en: 'Atharva', mr: 'अथर्व' },
      fullName: { en: 'Atharva Vivek Deshmukh', mr: 'चि. अथर्व विवेक देशमुख' },
      parentsIntro: { en: 'Beloved son of', mr: 'सौ. माधवी आणि श्री. विवेक प्रभाकर देशमुख यांचे सुपुत्र' },
      parents: {
        en: 'Mrs. Madhavi Vivek Deshmukh & Mr. Vivek Prabhakar Deshmukh',
        mr: 'श्रीमती माधवी विवेक देशमुख आणि श्री. विवेक प्रभाकर देशमुख',
      },
      blurb: {
        en: 'Steadfast, thoughtful, and drawn to heritage stories, warm conversations, and sunlit mornings.',
        mr: 'धीरगंभीर, संवेदनशील आणि परंपरा व आधुनिकतेचा सुंदर संगम जपणारा.',
      },
      portrait: '/assets/wedding/groom-portrait.webp',
      portraitAlt: {
        en: 'Groom Atharva in an ivory raw silk sherwani and royal saffron Maratha pheta',
        mr: 'हस्तिदंती शेरवानी आणि केशरी मराठा फेट्यात वर अथर्व',
      },
    },
    familiesSignOff: {
      en: 'Kulkarni & Deshmukh Families',
      mr: 'कुलकर्णी आणि देशमुख परिवार',
    },
  },
  wedding: {
    timezone: 'Asia/Kolkata',
    dateISO: '2027-02-14',
    muhuratTime: '12:35:00',
    ceremonyStartTime: '12:00:00',
    ceremonyEndTime: '14:00:00',
    dateDisplay: {
      en: 'Sunday, 14 February 2027',
      mr: 'रविवार, १४ फेब्रुवारी २०२७',
    },
    ceremonyWindowDisplay: {
      en: '12:00 PM – 2:00 PM IST',
      mr: 'दुपारी १२:०० – २:०० (IST)',
    },
    muhuratDisplay: {
      en: 'Goraj / Shubh Muhurat • 12:35 PM IST',
      mr: 'शुभ मुहूर्त • दुपारी १२:३५ वाजता',
    },
    muhuratInvitationLine: 'शुभमुहूर्त : दुपारी १२ वाजून ३५ मिनिटांनी',
  },
  openingMarathiLines: {
    invocation: '॥ श्री गणेशाय नमः ॥',
    subheading: 'सप्रेम निमंत्रण',
    stanza: [
      'दोन जीवांची सुंदर साथ,',
      'दोन कुटुंबांचे प्रेमळ नाते,',
      'आणि एका नव्या प्रवासाची सुरुवात...',
    ],
    coupleLine: 'सानिका आणि अथर्व',
    connectorWord: 'आणि',
    invitationLine: [
      'यांच्या शुभविवाह सोहळ्यास',
      'आपणांस सस्नेह निमंत्रण.',
    ],
  },
  scenes: {
    envelope: {
      closedImage: '/assets/wedding/royal-envelope.webp',
      openingVideo: '/assets/wedding/royal-envelope-opening.mp4',
      closedAlt: {
        en: 'Closed burgundy velvet wedding envelope with antique gold corner embroidery and an embossed S & A wax seal resting on cream silk with glowing brass diyas, burgundy roses, and jasmine buds',
        mr: 'हस्तिदंती रेशमी वस्त्रावर फुले व दिव्यांसह ठेवलेला गडद मरून मखमली लिफाफा आणि त्यावरील सोनेरी एस आणि ए राजमुद्रा',
      },
      awaitingText: {
        en: 'A beautiful beginning awaits...',
        mr: 'एका सुंदर सुरुवातीची प्रतीक्षा...',
      },
      tapPrompt: {
        en: 'Touch the seal to open',
        mr: 'उघडण्यासाठी राजमुद्रेवर स्पर्श करा',
      },
      skipLabel: {
        en: 'Skip',
        mr: 'पुढे जा',
      },
      reducedMotionEnter: {
        en: 'Enter Invitation',
        mr: 'निमंत्रण पाहा',
      },
    },
    invitation: {
      paperImage: '/assets/wedding/royal-invitation-paper.webp',
      paperAlt: {
        en: 'Handcrafted royal ivory cotton wedding invitation parchment framed by an antique gold twin-peacock floral arch, pink lotus flowers, jasmine blossoms, and burgundy roses',
        mr: 'सुवर्ण मयूर कमान, कमळ, मोगरा आणि मरून गुलाबांनी नटलेली पारंपरिक राजेशाही निमंत्रण पत्रिका',
      },
      continuePrompt: {
        en: 'Scroll for Divine Blessings',
        mr: 'पुढे पहा • श्री गणेश वंदना',
      },
    },
    blessings: {
      ganpatiImage: '/assets/wedding/royal-ganpati.webp',
      ganpatiAlt: {
        en: 'Lord Ganpati seated on a blooming pink lotus inside a carved wooden royal Maratha wada shrine adorned with fresh white jasmine garlands, brass samai lamps, and urli lotus bowls',
        mr: 'कोरीव लाकडी मराठा वाड्याच्या मंदिरात मोगऱ्याच्या हारांनी आणि प्रज्वलित समयांनी सजलेल्या मखरात कमळावर विराजमान श्री गणपती बाप्पा',
      },
      invocation: '॥ श्री गणेशाय नमः ॥',
      shlokaLines: [
        'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।',
        'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
      ],
      shlokaMeaning: {
        en: 'O Lord Ganesha of curved trunk, immense form, and the brilliance of a million suns — bless this sacred union and every step ahead without obstacles.',
        mr: 'हे वक्रतुंड, महाकाय, कोट्यवधी सूर्यांप्रमाणे तेजस्वी देवा, आमच्या सर्व शुभ कार्यांत सदैव निर्विघ्न यश दे.',
      },
    },
    hero: {
      headline: {
        en: 'SANIKA & ATHARVA',
        mr: 'सानिका आणि अथर्व',
      },
      tagline: {
        en: 'Together, Forever Begins.',
        mr: 'दोन जीवांची सुंदर साथ, आजपासून कायमची.',
      },
      dateLine: {
        en: '14 February 2027',
        mr: '१४ फेब्रुवारी २०२७',
      },
      heroImage: '/assets/wedding/couple-hero.webp',
      heroVideo: null,
      heroAlt: {
        en: 'Sanika and Atharva standing in a sunlit royal Maratha wada courtyard looking at each other with warm smiles',
        mr: 'राजवाड्याच्या प्रांगणात पारंपरिक वेशभूषेत सानिका आणि अथर्व',
      },
    },
    closing: {
      image: '/assets/wedding/closing-courtyard.webp',
      imageAlt: {
        en: 'Sunlit royal Maratha palace courtyard bathed in golden sunset light with glowing brass veranda lanterns',
        mr: 'संध्याकाळच्या सोनेरी प्रकाशात उजळलेले राजवाड्याचे भव्य प्रांगण',
      },
      marathiBlessing: [
        'तुमची उपस्थिती,',
        'आमच्या आनंदाला पूर्णत्व देईल.',
      ],
      englishBlessing: 'Your gracious presence will bring fullness to our joy.',
      withLove: {
        en: 'With love,',
        mr: 'स्नेहांकित,',
      },
    },
  },
  loveStory: [
    {
      id: 'first-meeting',
      dateLabel: { en: 'June 2022', mr: 'जून २०२२' },
      title: { en: 'The First Meeting', mr: 'पहिली भेट' },
      narrative: {
        en: 'What began as a quiet monsoon afternoon in Pune lingered long after the rain stopped — effortless conversation, shared stories, and an unhurried warmth beneath heritage arches.',
        mr: 'पुण्यातील एका पावसाळी दुपारी झालेली पहिली भेट — सहज गप्पा, हळुवार हास्य आणि मनात घर करणारा आपलेपणा.',
      },
      image: '/assets/wedding/story-1-meeting.webp',
      alt: {
        en: 'Carved wooden jharokha arches and jasmine courtyard in warm Pune afternoon light',
        mr: 'पुण्यातील ऐतिहासिक वाड्याचा कोरीव झरोका आणि मोगऱ्याचा बहर',
      },
    },
    {
      id: 'friendship-to-forever',
      dateLabel: { en: 'December 2023', mr: 'डिसेंबर २०२३' },
      title: { en: 'From Friendship to Forever', mr: 'मैत्रीतून नात्याकडे' },
      narrative: {
        en: 'Through winter walks and family festivals, best friendship quietly deepened into an unspoken certainty that every season felt brighter hand in hand.',
        mr: 'हिवाळ्यातील शांत पायी भटकंती आणि सण-उत्सवांच्या आनंदाने आमच्या मैत्रीला आयुष्यभराच्या साथीचे नाव दिले.',
      },
      image: '/assets/wedding/story-2-friendship.webp',
      alt: {
        en: 'Close-up of Sanika and Atharva standing close with emerald gold-zari Paithani and ivory silk sherwani',
        mr: 'हिरव्या पैठणीचा जरी काठ आणि हस्तिदंती शेरवानीमधील जवळचे क्षण',
      },
    },
    {
      id: 'proposal',
      dateLabel: { en: 'August 2026', mr: 'ऑगस्ट २०२६' },
      title: { en: 'The Beautiful Proposal', mr: 'सुंदर कबुली' },
      narrative: {
        en: 'Surrounded by twilight candlelight, fragrant white mogra, and burgundy roses, a quiet promise was whispered beneath the evening sky — and answered with joyful tears.',
        mr: 'संध्याकाळच्या समयांच्या प्रकाशात, मोगरा आणि गुलाबांच्या सुगंधात घेतलेले एक शांत पण कायमचे वचन.',
      },
      image: '/assets/wedding/story-3-proposal.webp',
      alt: {
        en: 'Candlelit royal courtyard seating framed by brass lanterns and deep burgundy rose arrangements',
        mr: 'दिव्यांच्या मंद प्रकाशात आणि गुलाबांच्या सजावटीत सजलेले प्रांगण',
      },
    },
    {
      id: 'forever-begins',
      dateLabel: { en: 'February 2027', mr: 'फेब्रुवारी २०२७' },
      title: { en: 'Our Forever Begins', mr: 'नव्या प्रवासाची सुरुवात' },
      narrative: {
        en: 'As our two families gather beneath the royal wada mandap in the grace of our elders and loved ones, two journeys become one timeless home.',
        mr: 'वडिलधाऱ्यांच्या आशीर्वादाने आणि आप्तस्वकीयांच्या साक्षीने, दोन कुटुंबांचे स्नेहबंध आता एका शुभ बंधनात बांधले जात आहेत.',
      },
      image: '/assets/wedding/couple-hero.webp',
      alt: {
        en: 'Sanika and Atharva in traditional Maharashtrian wedding attire ready to begin forever',
        mr: 'विवाह सोहळ्याच्या पारंपरिक वेशभूषेत सानिका आणि अथर्व',
      },
    },
  ],
  ceremonies: [
    {
      id: 'mata-pujan',
      name: { en: 'Mata Pujan', mr: 'माता पूजन' },
      subtitle: { en: 'Sacred Morning Blessings', mr: 'मंगलमय आरंभ' },
      dateISO: '2027-02-12',
      startTime: '09:00:00',
      endTime: '10:00:00',
      dateDisplay: { en: 'Friday, 12 February 2027', mr: 'शुक्रवार, १२ फेब्रुवारी २०२७' },
      timeDisplay: { en: '9:00 AM – 10:00 AM IST', mr: 'सकाळी ९:०० – १०:००' },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Traditional brass lamps, flowers and spiritual atmosphere as ancestral blessings are invoked for an auspicious beginning.',
        mr: 'पारंपरिक समया, ताजी फुले आणि मंगलमय मंत्रोच्चारात कुलदेवता व मातृशक्तीचे पूजन.',
      },
      dressCode: { en: 'Traditional Cotton & Silk in Ivory or Cream', mr: 'हस्तिदंती किंवा क्रीम रंगाचे पारंपरिक वस्त्र' },
      swatch: {
        primaryHex: '#FAF5E9',
        secondaryHex: '#B9975B',
        label: { en: 'Warm Ivory & Brass Gold', mr: 'शुभ्र हस्तिदंती आणि पितळी सोनेरी' },
      },
      mood: 'ivory-brass',
      image: '/assets/wedding/ceremony-mata-pujan.webp',
      alt: {
        en: 'Glowing brass samai lamps, copper kalash with mango leaves, and jasmine garlands for Mata Pujan',
        mr: 'माता पूजनासाठी प्रज्वलित समया आणि कलश स्थापना',
      },
    },
    {
      id: 'mehendi',
      name: { en: 'Mehendi', mr: 'मेहंदी सोहळा' },
      subtitle: { en: 'Afternoon of Emerald & Henna', mr: 'हिरव्या रंगाची सप्तरंगी मेहंदी' },
      dateISO: '2027-02-12',
      startTime: '16:00:00',
      endTime: '18:00:00',
      dateDisplay: { en: 'Friday, 12 February 2027', mr: 'शुक्रवार, १२ फेब्रुवारी २०२७' },
      timeDisplay: { en: '4:00 PM – 6:00 PM IST', mr: 'दुपारी ४:०० – ६:००' },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Emerald green, floral decorations and intricate henna designs amidst folk songs, jasmine strings, and garden high tea.',
        mr: 'पाचूचा हिरवा रंग, फुलांची सजावट आणि पारंपरिक गीतांच्या सुरावटीत नटलेला मेहंदी सोहळा.',
      },
      dressCode: { en: 'Muted Emerald, Sage & Botanical Florals', mr: 'पाचू हिरवा किंवा वनश्री रंगाचा पोशाख' },
      swatch: {
        primaryHex: '#234C3C',
        secondaryHex: '#B9975B',
        label: { en: 'Muted Emerald & Zari Gold', mr: 'पाचू हिरवा आणि जरी सोनेरी' },
      },
      mood: 'emerald-silk',
      image: '/assets/wedding/ceremony-mehendi.webp',
      alt: {
        en: 'Lush sunlit emerald courtyard colonnade adorned with white jasmine blossoms and carved heritage arches',
        mr: 'हिरव्या वनश्रीने आणि मोगऱ्याच्या फुलांनी सजलेले प्रांगण',
      },
    },
    {
      id: 'haldi',
      name: { en: 'Haldi', mr: 'हळद समारंभ' },
      subtitle: { en: 'Sunlit Marigolds & Laughter', mr: 'हळदीचा पिवळा बहर' },
      dateISO: '2027-02-13',
      startTime: '10:00:00',
      endTime: '12:00:00',
      dateDisplay: { en: 'Saturday, 13 February 2027', mr: 'शनिवार, १३ फेब्रुवारी २०२७' },
      timeDisplay: { en: '10:00 AM – 12:00 PM IST', mr: 'सकाळी १०:०० – दुपारी १२:००' },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Sunshine yellow, marigold flowers and joyful candid moments in the open courtyard beneath fragrant floral canopies.',
        mr: 'झेंडूच्या फुलांची कमान, हळदीचा सुगंध आणि आनंदाने भरलेले हसरे क्षण.',
      },
      dressCode: { en: 'Sunshine Yellow, Mustard & Ivory Cotton', mr: 'पिवळा, केशरी किंवा शुभ्र सुती पोशाख' },
      swatch: {
        primaryHex: '#D8A236',
        secondaryHex: '#FAF5E9',
        label: { en: 'Turmeric Gold & Ivory', mr: 'हळद सोनेरी आणि हस्तिदंती' },
      },
      mood: 'marigold-sun',
      image: '/assets/wedding/ceremony-haldi.webp',
      alt: {
        en: 'Sun-drenched marigold garlands, mogra flowers, and golden brass ceremonial vessels on wada stone steps',
        mr: 'झेंडू आणि मोगऱ्याच्या फुलांनी सजलेले सोनेरी प्रांगण आणि पितळी भांडी',
      },
    },
    {
      id: 'sangeet',
      name: { en: 'Sangeet', mr: 'संगीत संध्या' },
      subtitle: { en: 'Evening of Music & Fairy Lights', mr: 'सूर, ताल आणि रोषणाईची रात्र' },
      dateISO: '2027-02-13',
      startTime: '19:00:00',
      endTime: '22:00:00',
      dateDisplay: { en: 'Saturday, 13 February 2027', mr: 'शनिवार, १३ फेब्रुवारी २०२७' },
      timeDisplay: { en: '7:00 PM – 10:00 PM IST', mr: 'संध्याकाळी ७:०० – १०:००' },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Royal burgundy, warm fairy lights and luxurious evening celebrations filled with family dances, classical fusion, and candlelight.',
        mr: 'गडद मरून मखमली सजावट, मंद सोनेरी दिव्यांची झगमग आणि कुटुंबीयांच्या नृत्यांचा बहारदार सोहळा.',
      },
      dressCode: { en: 'Royal Burgundy, Wine & Antique Gold', mr: 'राजेशाही मरून किंवा सोनेरी सायंकाळचा पोशाख' },
      swatch: {
        primaryHex: '#650D24',
        secondaryHex: '#E8D8B8',
        label: { en: 'Royal Burgundy & Champagne', mr: 'राजेशाही मरून आणि शॅम्पेन' },
      },
      mood: 'burgundy-twilight',
      image: '/assets/wedding/ceremony-sangeet.webp',
      alt: {
        en: 'Royal palace twilight courtyard draped in burgundy velvet and warm golden fairy lights',
        mr: 'मरून मखमली पडदे आणि सोनेरी दिव्यांनी सजलेली संगीत संध्या',
      },
    },
    {
      id: 'wedding',
      name: { en: 'Wedding', mr: 'शुभविवाह सोहळा' },
      subtitle: { en: 'The Sacred Antarpat & Saptapadi', mr: 'मंगलाष्टके आणि सप्तपदी' },
      dateISO: '2027-02-14',
      startTime: '12:00:00',
      endTime: '14:00:00',
      dateDisplay: { en: 'Sunday, 14 February 2027', mr: 'रविवार, १४ फेब्रुवारी २०२७' },
      timeDisplay: { en: '12:00 PM – 2:00 PM IST', mr: 'दुपारी १२:०० – २:००' },
      muhuratNote: {
        en: 'Auspicious Muhurat: 12:35 PM IST',
        mr: 'शुभ मुहूर्त: दुपारी १२:३५ वाजता',
      },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Royal Maharashtrian mandap, jasmine flowers, traditional lamps and sacred wedding rituals culminating in Mangalashtak and Saptapadi.',
        mr: 'मोगऱ्याच्या वेलींनी सजलेला भव्य मराठा मंडप, मंगल वाद्यांचे सूर आणि पवित्र मंगलाष्टकांचा क्षण.',
      },
      dressCode: { en: 'Heritage Paithani, Silk Sarees & Kurta-Pheta', mr: 'पैठणी, पारंपरिक रेशमी साडी आणि कुर्ता-फेटा' },
      swatch: {
        primaryHex: '#650D24',
        secondaryHex: '#234C3C',
        label: { en: 'Paithani Burgundy & Emerald', mr: 'पैठणी मरून आणि पाचू हिरवा' },
      },
      mood: 'royal-mandap',
      image: '/assets/wedding/ceremony-wedding.webp',
      alt: {
        en: 'Carved wooden Maharashtrian wedding mandap draped with fresh white jasmine and burgundy roses',
        mr: 'मोगरा आणि गुलाबांनी सजवलेला पारंपरिक मराठा विवाह मंडप',
      },
    },
    {
      id: 'reception',
      name: { en: 'Reception', mr: 'स्वागत समारंभ' },
      subtitle: { en: 'An Evening Toast to Forever', mr: 'स्नेहभोजन आणि सदिच्छा संध्या' },
      dateISO: '2027-02-14',
      startTime: '19:00:00',
      endTime: '22:00:00',
      dateDisplay: { en: 'Sunday, 14 February 2027', mr: 'रविवार, १४ फेब्रुवारी २०२७' },
      timeDisplay: { en: '7:00 PM – 10:00 PM IST', mr: 'संध्याकाळी ७:०० – १०:००' },
      venue: { en: 'Rajwada Heritage Palace, Pune (Demo Venue)', mr: 'राजवाडा हेरिटेज पॅलेस, पुणे (प्रात्यक्षिक स्थळ)' },
      description: {
        en: 'Champagne gold, ivory roses and luxury evening decor as both families welcome guests for dinner and warm wishes.',
        mr: 'शॅम्पेन सोनेरी रोषणाई, पांढरे गुलाब आणि स्नेहभोजनासह नवदाम्पत्यास शुभाशीर्वाद देण्याची संध्या.',
      },
      dressCode: { en: 'Champagne Gold, Ivory Silk & Evening Formals', mr: 'शॅम्पेन सोनेरी किंवा हस्तिदंती भरजरी पोशाख' },
      swatch: {
        primaryHex: '#E8D8B8',
        secondaryHex: '#B9975B',
        label: { en: 'Champagne Silk & Antique Gold', mr: 'शॅम्पेन सिल्क आणि अँटिक गोल्ड' },
      },
      mood: 'champagne-evening',
      image: '/assets/wedding/ceremony-reception.webp',
      alt: {
        en: 'Luxury reception pavilion with champagne silk drapes, ivory roses, and tall brass candelabras',
        mr: 'शॅम्पेन पडदे आणि पांढऱ्या गुलाबांनी सजलेला स्वागत समारंभ मंडप',
      },
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      src: '/assets/wedding/couple-hero.webp',
      caption: { en: 'Sunlit Vows in the Wada', mr: 'राजवाड्यातील सोनेरी क्षण' },
      alt: {
        en: 'Sanika and Atharva smiling shyly at each other between carved teak pillars',
        mr: 'कोरीव लाकडी खांबांजवळ लाजून हसणारे सानिका आणि अथर्व',
      },
      aspect: 'landscape',
      tiltDeg: -1.4,
    },
    {
      id: 'gal-2',
      src: '/assets/wedding/gallery-candid-1.webp',
      caption: { en: 'Whispered Laughter', mr: 'गुपित हास्य' },
      alt: {
        en: 'Close-up editorial portrait of Sanika and Atharva smiling shyly at each other beneath carved arches',
        mr: 'कोरीव कमानींखाली लाजून हसणारे सानिका आणि अथर्व',
      },
      aspect: 'portrait',
      tiltDeg: 1.5,
    },
    {
      id: 'gal-3',
      src: '/assets/wedding/bride-portrait.webp',
      caption: { en: 'Emerald & Mogra', mr: 'पैठणी आणि मोगरा' },
      alt: {
        en: 'Editorial portrait of Sanika in emerald Paithani silk, pearl nath, and jasmine flowers',
        mr: 'हिरव्या पैठणीत आणि नथेत वधू सानिका',
      },
      aspect: 'portrait',
      tiltDeg: -1.1,
    },
    {
      id: 'gal-4',
      src: '/assets/wedding/gallery-candid-2.webp',
      caption: { en: 'The Sacred Mandap', mr: 'मोगऱ्याचा मंडप' },
      alt: {
        en: 'Royal carved wooden Maratha wedding mandap draped with white jasmine, burgundy roses, and sacred fire',
        mr: 'मोगरा आणि गुलाबांनी सजवलेला पारंपरिक मराठा विवाह मंडप',
      },
      aspect: 'landscape',
      tiltDeg: 1.2,
    },
    {
      id: 'gal-5',
      src: '/assets/wedding/groom-portrait.webp',
      caption: { en: 'Saffron Pheta & Grace', mr: 'भगवा फेटा आणि रुबाब' },
      alt: {
        en: 'Editorial portrait of Atharva in ivory silk sherwani and royal saffron pheta',
        mr: 'हस्तिदंती शेरवानी आणि केशरी फेट्यात वर अथर्व',
      },
      aspect: 'portrait',
      tiltDeg: -1.6,
    },
    {
      id: 'gal-6',
      src: '/assets/wedding/story-3-proposal.webp',
      caption: { en: 'Under Candlelight', mr: 'दिव्यांच्या साक्षीने' },
      alt: {
        en: 'Evening courtyard lounge glowing with brass lanterns, candles, and burgundy roses',
        mr: 'दिव्यांच्या प्रकाशात आणि गुलाबांच्या सजावटीत सजलेले प्रांगण',
      },
      aspect: 'landscape',
      tiltDeg: 1.0,
    },
    {
      id: 'gal-7',
      src: '/assets/wedding/story-1-meeting.webp',
      caption: { en: 'Where It All Began', mr: 'जिथे सारे सुरू झाले' },
      alt: {
        en: 'Sunlit heritage carved wooden jharokha courtyard in Pune',
        mr: 'पुण्यातील ऐतिहासिक वाड्याचा सोनेरी झरोका आणि प्रांगण',
      },
      aspect: 'landscape',
      tiltDeg: -0.9,
    },
    {
      id: 'gal-8',
      src: '/assets/wedding/closing-courtyard.webp',
      caption: { en: 'Into Golden Dusk', mr: 'सोनेरी संध्याकाळ' },
      alt: {
        en: 'Royal Maratha palace courtyard washed in golden sunset light',
        mr: 'सूर्यास्ताच्या सोनेरी प्रकाशातील राजवाड्याचे प्रांगण',
      },
      aspect: 'landscape',
      tiltDeg: 1.3,
    },
  ],
  venue: {
    isFictionalDemoVenue: true,
    name: {
      en: 'Rajwada Heritage Palace, Pune',
      mr: 'राजवाडा हेरिटेज पॅलेस, पुणे',
    },
    city: {
      en: 'Pune, Maharashtra (Fictional Demonstration Venue)',
      mr: 'पुणे, महाराष्ट्र (काल्पनिक प्रात्यक्षिक स्थळ)',
    },
    image: '/assets/wedding/venue-palace.webp',
    imageAlt: {
      en: 'Grand Maratha heritage palace courtyard with carved teakwood colonnades and hanging brass lanterns at sunset',
      mr: 'सूर्यास्ताच्या वेळी कोरीव लाकडी कमानी आणि पितळी कंदीलांनी सजलेला राजवाडा',
    },
    description: {
      en: 'Inspired by the timeless architectural grace of historic Maratha wadas — carved teak colonnades, basalt stone courtyards, and soft brass lanterns welcoming cherished family and friends.',
      mr: 'ऐतिहासिक मराठा वाड्यांच्या भव्य स्थापत्यकलेतून साकारलेले प्रांगण — कोरीव लाकडी खांब आणि पितळी दिव्यांचा उबदार प्रकाश.',
    },
    verifiedAddress: null,
    googleMapsUrl: null,
    demoUnavailableNotice: {
      en: 'Fictional Demonstration Venue — Live directions and Google Maps links are disabled in this showcase until a verified client venue address is configured in wedding.config.ts.',
      mr: 'हे काल्पनिक प्रात्यक्षिक स्थळ आहे — प्रत्यक्ष पत्ता आणि गुगल मॅप दिशा केवळ अधिकृत ग्राहकाच्या ठिकाणासाठी सक्रिय केल्या जातात.',
    },
  },
  rsvp: {
    whatsappNumber: null,
    maxGuests: 8,
    deadlineDisplay: {
      en: 'Kindly respond by 25 January 2027',
      mr: 'कृपया २५ जानेवारी २०२७ पूर्वी कळवावे',
    },
    demoNotice: {
      en: 'Demonstration Preview Mode — Submitting generates a local invitation response card preview without transmitting data to any backend or phone number. Configure rsvp.whatsappNumber in wedding.config.ts to enable direct WhatsApp delivery.',
      mr: 'प्रात्यक्षिक नमुना आवृत्ती — येथे नोंदवलेला प्रतिसाद केवळ स्थानिक पडताळणीसाठी दर्शविला जाईल; कोणतीही माहिती सर्व्हर किंवा फोन नंबरवर पाठवली जाणार नाही.',
    },
  },
  audio: {
    src: '/assets/wedding/audio/royal-wedding-ambience.m4a',
    title: {
      en: 'Raag Yaman — Royal Courtyard Prelude',
      mr: 'राग यमन — मंगल स्वर',
    },
    composerNote: {
      en: 'Original ambient synthesis',
      mr: 'मूळ वाद्य संगीत',
    },
  },
};
