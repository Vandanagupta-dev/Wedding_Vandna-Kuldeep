import { EventDetail, StoryMilestone, GalleryPhoto } from '../types';

export const weddingConfig = {
  general: {
    monogram: "K & V",
    title: {
      en: "The Wedding Celebration of Vandana (D/o Smt. Kaushalya Devi & Shri Muneeb Gupta)",
      hi: "शुभ विवाह - वंदना (सुपुत्री: श्रीमती कौशल्या देवी एवं श्री मुनीब गुप्ता)",
    },
    subTitle: {
      en: "Invitation from the Bride's Family",
      hi: "वधू पक्ष (लड़की वालों) की ओर से स्नेह निमंत्रण",
    },
    hashtag: "#KuldeepWedsVandana",
    saveTheDateText: {
      en: "SAVE THE DATE",
      hi: "शुभ तिथि सुरक्षित करें",
    },
    weddingDateISO: "2027-03-09T19:00:00+05:30",
    displayDate: {
      en: "Tuesday, 9th March 2027",
      hi: "मंगलवार, ९ मार्च २०२७",
    },
    rsvpDeadline: {
      en: "25th February 2027",
      hi: "२५ फरवरी २०२७",
    },
    invitationUrl: "https://kuldeep-weds-vandana.vercel.app",
    googleDriveAlbumUrl: "https://drive.google.com/drive/folders/13O0uqQGrukB16YHMznczT9_Ms0uQDuK7",
    contactNumber: "+91 72330 32902",
    contactEmail: "",
    audioTrack: "/mangal-rang.mp3",
    audioTitle: "Mangal Rang - Ramayana",
  },

  couple: {
    groom: {
      name: {
        en: "Kuldeep",
        hi: "कुलदीप",
      },
      nickname: "Kuldeep",
      title: {
        en: "The Groom",
        hi: "वर",
      },
      bio: {
        en: "Kind-hearted, dedicated, and ready to embark on this beautiful sacred journey of a lifetime with Vandana.",
        hi: "स्नेही, कर्मठ और वंदना के संग जीवन के नए एवं सुखद अध्याय की शुरुआत के लिए तत्पर।",
      },
      parents: {
        en: "Smt. Savitri Devi & Shri Rajesh Gupta",
        hi: "श्रीमती सावित्री देवी एवं श्री राजेश गुप्ता",
        father: {
          en: "Shri Rajesh Gupta",
          hi: "श्री राजेश गुप्ता",
        },
        mother: {
          en: "Smt. Savitri Devi",
          hi: "श्रीमती सावित्री देवी",
        },
      },
      grandparents: {
        en: "Blessings of Ancestors",
        hi: "पूज्य पूर्वजों का शुभाशीर्वाद",
      },
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80",
      socialHandle: "@kuldeep",
    },
    bride: {
      name: {
        en: "Vandana",
        hi: "वंदना",
      },
      nickname: "Vandana",
      title: {
        en: "The Bride",
        hi: "वधू",
      },
      bio: {
        en: "Graceful, loving, and bringing sunshine and happiness everywhere she goes.",
        hi: "सौम्य, स्नेहमयी और अपनी मुस्कान से सभी का दिल जीतने वाली।",
      },
      parents: {
        en: "Smt. Kaushalya Devi & Shri Muneeb Gupta",
        hi: "श्रीमती कौशल्या देवी एवं श्री मुनीब गुप्ता",
        father: {
          en: "Shri Muneeb Gupta",
          hi: "श्री मुनीब गुप्ता",
        },
        mother: {
          en: "Smt. Kaushalya Devi",
          hi: "श्रीमती कौशल्या देवी",
        },
      },
      grandparents: {
        en: "Blessings of Ancestors",
        hi: "पूज्य पूर्वजों का शुभाशीर्वाद",
      },
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
      socialHandle: "@vandana",
    },
    coupleHeroPhoto: "/images/couple-hero.jpeg",
    couplePortrait: "/images/couple-hero.jpeg",
  },

  invitationWording: {
    blessingHeader: {
      en: "|| Om Sri Ganeshaya Namah ||",
      hi: "॥ श्री गणेशाय नमः ॥",
    },
    invitationGreeting: {
      en: "Smt. Kaushalya Devi & Shri Muneeb Gupta cordially invite you with family,",
      hi: "श्रीमती कौशल्या देवी एवं श्री मुनीब गुप्ता सपरिवार आपको सादर आमंत्रित करते हैं,",
    },
    hostNames: {
      en: "Gupta Family (Bride's Side)",
      hi: "गुप्ता परिवार (वधू पक्ष)",
    },
    invitationBody: {
      en: "to celebrate the auspicious wedding ceremony of their beloved daughter Vandana with Kuldeep (S/o Smt. Savitri Devi & Shri Rajesh Gupta).",
      hi: "अपनी सुपुत्री वंदना के पावन परिणय संस्कार (संग कुलदीप, सुपुत्र: श्रीमती सावित्री देवी एवं श्री राजेश गुप्ता) के मांगलिक अवसर पर पधारकर वर-वधू को अपना शुभाशीर्वाद प्रदान करें।",
    },
    closingNote: {
      en: "Your gracious presence and heartfelt blessings are cordially solicited to make this sacred occasion memorable. Warm regards from the Bride's family.",
      hi: "आपकी गरिमामयी उपस्थिति एवं मंगलमय आशीर्वाद हमारे लिए परम सौभाग्य का प्रतीक होगा। दर्शनाभिलाषी: समस्त गुप्ता परिवार एवं स्वजन।",
    },
    rsvpContact: {
      en: "RSVP by 25th February 2027 • Muneeb Gupta & Family • #KuldeepWedsVandana",
      hi: "उपस्थिति पुष्टि २५ फरवरी २०२७ तक • मुनीब गुप्ता एवं परिवार • #KuldeepWedsVandana",
    },
  },

  venues: {
    wedding: {
      id: "wedding-venue",
      tag: {
        en: "Wedding Venue",
        hi: "विवाह स्थल",
      },
      name: {
        en: "Shiv Marriage Hall",
        hi: "शिव मैरिज हॉल",
      },
      city: {
        en: "Fazilnagar, Kushinagar, Uttar Pradesh",
        hi: "फाजिलनगर, कुशीनगर, उत्तर प्रदेश",
      },
      address: {
        en: "Shiv Marriage Hall, Fazilnagar, Kushinagar, Uttar Pradesh, India",
        hi: "शिव मैरिज हॉल, फाजिलनगर, कुशीनगर, उत्तर प्रदेश, भारत",
      },
      date: {
        en: "Tuesday, 9th March 2027",
        hi: "मंगलवार, ९ मार्च २०२७",
      },
      mapSearchUrl: "https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6",
      mapDirectionsUrl: "https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6",
      mapEmbedUrl: "https://maps.google.com/maps?q=Fazilnagar%2C%20Kushinagar%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    },
    haldiMehandi: {
      id: "haldi-mehandi-venue",
      tag: {
        en: "Haldi & Mehandi Venue",
        hi: "हल्दी एवं मेहंदी स्थल",
      },
      name: {
        en: "Bardaha Bazar, Kushinagar",
        hi: "बरदहा बाज़ार, कुशीनगर",
      },
      city: {
        en: "Bardaha Bazar, Kushinagar, Uttar Pradesh",
        hi: "बरदहा बाज़ार, कुशीनगर, उत्तर प्रदेश",
      },
      address: {
        en: "Bardaha Bazar, Kushinagar, Uttar Pradesh, India",
        hi: "बरदहा बाज़ार, कुशीनगर, उत्तर प्रदेश, भारत",
      },
      ceremonies: [
        { name: "🌼 Haldi", date: "7 Mar 2027", time: "10:00 AM" },
        { name: "🌿 Mehandi", date: "8 Mar 2027", time: "12:00 PM" },
      ],
      mapSearchUrl: "https://www.google.com/maps/search/?api=1&query=Bardaha%20Bazar%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Bardaha%20Bazar%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      mapEmbedUrl: "https://maps.google.com/maps?q=Bardaha%20Bazar%2C%20Kushinagar%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    },
    preWedding: {
      id: "pre-wedding-venue",
      tag: {
        en: "Tilak & Sangeet Venue",
        hi: "तिलक एवं संगीत स्थल",
      },
      name: {
        en: "Naurangia, Kushinagar",
        hi: "नौरंगिया, कुशीनगर",
      },
      city: {
        en: "Naurangia, Kushinagar, Uttar Pradesh",
        hi: "नौरंगिया, कुशीनगर, उत्तर प्रदेश",
      },
      address: {
        en: "Naurangia, Kushinagar, Uttar Pradesh, India",
        hi: "नौरंगिया, कुशीनगर, उत्तर प्रदेश, भारत",
      },
      ceremonies: [
        { name: "🪔 Tilak", date: "4 Mar 2027", time: "6:00 PM" },
        { name: "🎶 Sangeet", date: "8 Mar 2027", time: "7:00 PM" },
      ],
      mapSearchUrl: "https://www.google.com/maps/search/?api=1&query=Naurangia%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      mapDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Naurangia%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      mapEmbedUrl: "https://maps.google.com/maps?q=Naurangia%2C%20Kushinagar%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    },
  },

  // Main single venue accessor for compatibility
  venue: {
    name: {
      en: "Shiv Marriage Hall",
      hi: "शिव मैरिज हॉल",
    },
    sublocation: {
      en: "Fazilnagar, Kushinagar, Uttar Pradesh",
      hi: "फाजिलनगर, कुशीनगर, उत्तर प्रदेश",
    },
    city: {
      en: "Fazilnagar, Kushinagar",
      hi: "फाजिलनगर, कुशीनगर",
    },
    address: {
      en: "Shiv Marriage Hall, Fazilnagar, Kushinagar, Uttar Pradesh",
      hi: "शिव मैरिज हॉल, फाजिलनगर, कुशीनगर, उत्तर प्रदेश",
    },
    mapEmbedUrl: "https://maps.google.com/maps?q=Fazilnagar%2C%20Kushinagar%2C%20Uttar%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6",
    mapSearchUrl: "https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6",
    parkingInfo: {
      en: "Dedicated guest parking and vehicle assistance available at both venues in Fazilnagar and Naurangia.",
      hi: "फाजिलनगर एवं नौरंगिया दोनों स्थानों पर वाहनों के लिए सुव्यवस्थित पार्किंग व्यवस्था उपलब्ध है।",
    },
    accommodationInfo: {
      en: "Comfortable guest lodging and stay arrangements have been made for outstation guests in Kushinagar.",
      hi: "कुशीनगर आगमन पर सभी सम्मानित दूरस्थ अतिथियों के लिए विश्राम व आवास की समुचित व्यवस्था की गई है।",
    },
    airportDistance: {
      en: "Kushinagar International Airport (KBK) is nearby (~20 km).",
      hi: "कुशीनगर अंतरराष्ट्रीय हवाई अड्डा (KBK) निकट ही स्थित है (लगभग २० किमी)।",
    },
    railwayDistance: {
      en: "Gorakhpur Junction (GKP) & Deoria Sadar are conveniently accessible.",
      hi: "गोरखपुर जंक्शन एवं देवरिया सदर रेलवे स्टेशन से आवागमन सुगम है।",
    },
  },

  events: [
    {
      id: "tilak",
      emoji: "🪔",
      name: {
        en: "Tilak",
        hi: "तिलक संस्कार",
      },
      subtitle: {
        en: "Auspicious Tilak Ceremony",
        hi: "शुभ तिलक एवं शगुन",
      },
      date: "2027-03-04",
      displayDate: {
        en: "4 Mar 2027",
        hi: "४ मार्च २०२७",
      },
      time: {
        en: "6:00 PM",
        hi: "सायं ६:०० बजे",
      },
      venue: {
        en: "Naurangia, Kushinagar",
        hi: "नौरंगिया, कुशीनगर",
      },
      address: {
        en: "Naurangia, Kushinagar, Uttar Pradesh",
        hi: "नौरंगिया, कुशीनगर, उत्तर प्रदेश",
      },
      description: {
        en: "The sacred Tilak ceremony marking the auspicious beginning of the wedding festivities with traditional rituals and blessings.",
        hi: "पारंपरिक शगुन एवं तिलक की पावन रस्म के साथ मांगलिक विवाह महोत्सव का शुभारंभ।",
      },
      dressCode: {
        en: "Traditional Ethnic",
        hi: "पारंपरिक एथनिक परिधान",
      },
      dressCodeColorHex: "#D4AF75",
      iconName: "Gift",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Naurangia%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      calendarEvent: {
        title: "Kuldeep & Vandana - Tilak Ceremony",
        description: "Tilak Ceremony at Naurangia, Kushinagar. Dress code: Traditional Ethnic",
        location: "Naurangia, Kushinagar, Uttar Pradesh",
        startTime: "20270304T123000Z",
        endTime: "20270304T163000Z",
      },
    },
    {
      id: "haldi",
      emoji: "🌼",
      name: {
        en: "Haldi",
        hi: "हल्दी उत्सव",
      },
      subtitle: {
        en: "A Morning of Turmeric & Sunshine",
        hi: "पीतांबरी उल्लास एवं मंगल हल्दी",
      },
      date: "2027-03-07",
      displayDate: {
        en: "7 Mar 2027",
        hi: "७ मार्च २०२७",
      },
      time: {
        en: "10:00 AM",
        hi: "प्रातः १०:०० बजे",
      },
      venue: {
        en: "Bardaha Bazar, Kushinagar",
        hi: "बरदहा बाज़ार, कुशीनगर",
      },
      address: {
        en: "Bardaha Bazar, Kushinagar, Uttar Pradesh",
        hi: "बरदहा बाज़ार, कुशीनगर, उत्तर प्रदेश",
      },
      description: {
        en: "An auspicious morning filled with golden turmeric paste, fresh marigolds, upbeat folk music, and joyous laughter at Bardaha Bazar.",
        hi: "बरदहा बाज़ार में हल्दी के पावन लेप, गेंदे के फूलों और पारिवारिक मंगल गीतों के संग खुशियों का उत्सव।",
      },
      dressCode: {
        en: "Shades of Yellow",
        hi: "पीले रंग के परिधान",
      },
      dressCodeColorHex: "#F2B705",
      iconName: "Sun",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Bardaha%20Bazar%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      calendarEvent: {
        title: "Kuldeep & Vandana - Haldi Ceremony",
        description: "Haldi Ceremony at Bardaha Bazar, Kushinagar. Dress code: Shades of Yellow",
        location: "Bardaha Bazar, Kushinagar, Uttar Pradesh",
        startTime: "20270307T043000Z",
        endTime: "20270307T083000Z",
      },
    },
    {
      id: "mehandi",
      emoji: "🌿",
      name: {
        en: "Mehandi",
        hi: "मेहंदी उत्सव",
      },
      subtitle: {
        en: "Henna Blossoms & Folk Beats",
        hi: "सजी मेहंदी एवं लोक संगीत",
      },
      date: "2027-03-08",
      displayDate: {
        en: "8 Mar 2027",
        hi: "८ मार्च २०२७",
      },
      time: {
        en: "12:00 PM",
        hi: "दोपहर १२:०० बजे",
      },
      venue: {
        en: "Bardaha Bazar, Kushinagar",
        hi: "बरदहा बाज़ार, कुशीनगर",
      },
      address: {
        en: "Bardaha Bazar, Kushinagar, Uttar Pradesh",
        hi: "बरदहा बाज़ार, कुशीनगर, उत्तर प्रदेश",
      },
      description: {
        en: "Intricate henna designs, fragrant green pastes, traditional beats, and celebration of love at Bardaha Bazar.",
        hi: "बरदहा बाज़ार में हाथों में रचेगी पिया के नाम की मेहंदी, लोक संगीत और आनंदमय माहौल।",
      },
      dressCode: {
        en: "Greens & Pastels",
        hi: "हरा एवं हल्का पेस्टल रंग",
      },
      dressCodeColorHex: "#244A3B",
      iconName: "Sparkles",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Bardaha%20Bazar%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      calendarEvent: {
        title: "Kuldeep & Vandana - Mehandi Ceremony",
        description: "Mehandi Ceremony at Bardaha Bazar, Kushinagar. Dress code: Greens & Pastels",
        location: "Bardaha Bazar, Kushinagar, Uttar Pradesh",
        startTime: "20270308T063000Z",
        endTime: "20270308T103000Z",
      },
    },
    {
      id: "sangeet",
      emoji: "🎶",
      name: {
        en: "Sangeet",
        hi: "संगीत संध्या",
      },
      subtitle: {
        en: "Music, Dance & Glitz Night",
        hi: "सुर, ताल एवं पारिवारिक नृत्य",
      },
      date: "2027-03-08",
      displayDate: {
        en: "8 Mar 2027",
        hi: "८ मार्च २०२७",
      },
      time: {
        en: "7:00 PM",
        hi: "सायं ७:०० बजे",
      },
      venue: {
        en: "Naurangia, Kushinagar",
        hi: "नौरंगिया, कुशीनगर",
      },
      address: {
        en: "Naurangia, Kushinagar, Uttar Pradesh",
        hi: "नौरंगिया, कुशीनगर, उत्तर प्रदेश",
      },
      description: {
        en: "An evening of dazzling family dance performances, upbeat music, and joyous celebration.",
        hi: "पारिवारिक नृत्य प्रस्तुतियां, सुरमयी संगीत और खुशियों से सजी एक यादगार शाम।",
      },
      dressCode: {
        en: "Indo-Western Glam",
        hi: "इंडो-वेस्टर्न ग्लैमरस परिधान",
      },
      dressCodeColorHex: "#9B51E0",
      iconName: "Music",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Naurangia%2C%20Kushinagar%2C%20Uttar%20Pradesh",
      calendarEvent: {
        title: "Kuldeep & Vandana - Sangeet Night",
        description: "Sangeet Ceremony at Naurangia, Kushinagar. Dress code: Indo-Western Glam",
        location: "Naurangia, Kushinagar, Uttar Pradesh",
        startTime: "20270308T133000Z",
        endTime: "20270308T183000Z",
      },
    },
    {
      id: "wedding",
      emoji: "💍",
      name: {
        en: "Wedding & Welcome of Baraat",
        hi: "शुभ विवाह एवं बारात अगवानी",
      },
      subtitle: {
        en: "Baraat Welcome & Sacred Vedic Vivah at Fazilnagar",
        hi: "फाजिलनगर में भव्य बारात अगवानी, द्वार पूजा एवं शुभ विवाह",
      },
      date: "2027-03-09",
      displayDate: {
        en: "Tuesday, 9th March 2027",
        hi: "मंगलवार, ९ मार्च २०२७",
      },
      time: {
        en: "7:00 PM",
        hi: "सायं ७:०० बजे",
      },
      venue: {
        en: "Shiv Marriage Hall, Fazilnagar",
        hi: "शिव मैरिज हॉल, फाजिलनगर",
      },
      address: {
        en: "Shiv Marriage Hall, Fazilnagar, Kushinagar, Uttar Pradesh",
        hi: "शिव मैरिज हॉल, फाजिलनगर, कुशीनगर, उत्तर प्रदेश",
      },
      description: {
        en: "Grand welcome of Baraat at Shiv Marriage Hall, Fazilnagar, followed by Dwar Puja, Jayamala, Bhoj, and sacred Vedic Vivah rituals around the holy fire.",
        hi: "शिव मैरिज हॉल, फाजिलनगर में भव्य बारात अगवानी, द्वार पूजा, जयमाला, प्रीतिभोज एवं पवित्र अग्नि के समक्ष सात फेरे लेकर वैवाहिक संस्कार संपन्न होगा।",
      },
      dressCode: {
        en: "Traditional Attire",
        hi: "शाही पारंपरिक परिधान",
      },
      dressCodeColorHex: "#641C32",
      iconName: "HeartHandshake",
      mapUrl: "https://maps.app.goo.gl/azUQ76UcAwgAsJ5J6",
      calendarEvent: {
        title: "Kuldeep & Vandana - Wedding & Phere",
        description: "Wedding Ceremony at Fazilnagar, Kushinagar. Dress code: Traditional Attire",
        location: "Fazilnagar, Kushinagar, Uttar Pradesh",
        startTime: "20270309T133000Z",
        endTime: "20270309T203000Z",
      },
    },
  ] as EventDetail[],

  storyMilestones: [
    {
      year: "The Beginning",
      title: {
        en: "When Paths Crossed",
        hi: "जब राहें मिलीं",
      },
      description: {
        en: "A beautiful introduction guided by destiny and family blessings, where simple conversations turned into heartfelt understanding.",
        hi: "परिवारों के आशीर्वाद और नियति के सुखद संयोग से शुरू हुई वह बातचीत जो आत्मीयता में बदल गई।",
      },
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
      location: "Kushinagar",
    },
    {
      year: "The Connection",
      title: {
        en: "Growing Closer Each Day",
        hi: "दिन-ब-दिन बढ़ता विश्वास",
      },
      description: {
        en: "Sharing values, mutual respect, dreams for the future, and realizing that every moment together feels like home.",
        hi: "आपसी समझ, सम्मान और भविष्य के सुंदर सपनों को संजोते हुए एक दूसरे का साथ।",
      },
      image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80",
      location: "Uttar Pradesh",
    },
    {
      year: "9th March 2027",
      title: {
        en: "The Beginning of Forever",
        hi: "जीवन भर का पावन संगम",
      },
      description: {
        en: "Together with our families, we joyfully invite you to celebrate the beginning of our forever in Fazilnagar, Kushinagar.",
        hi: "अपने परिवारों के साथ, हम फाजिलनगर, कुशीनगर में अपने नए जीवन की शुरुआत पर आपका स्वागत करते हैं।",
      },
      image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
      location: "Fazilnagar, Kushinagar",
    },
  ] as StoryMilestone[],

  galleryPhotos: [
    {
      id: "gal-1",
      url: "/images/couple-hero.jpeg",
      thumbnail: "/images/couple-hero.jpeg",
      caption: {
        en: "Kuldeep & Vandana",
        hi: "कुलदीप एवं वंदना",
      },
      category: "pre-wedding",
    },
    {
      id: "gal-2",
      url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
      caption: {
        en: "Henna & Festivities",
        hi: "मेहंदी एवं उत्सव",
      },
      category: "ceremony",
    },
    {
      id: "gal-3",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
      thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=600&q=80",
      caption: {
        en: "Golden Moments",
        hi: "सुनेहरे पल",
      },
      category: "pre-wedding",
    },
    {
      id: "gal-4",
      url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1200&q=85",
      thumbnail: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=80",
      caption: {
        en: "Traditional Radiance",
        hi: "पारंपरिक सुंदरता",
      },
      category: "ceremony",
    },
    {
      id: "gal-5",
      url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
      thumbnail: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
      caption: {
        en: "Laughter & Smiles",
        hi: "सहज मुस्कान",
      },
      category: "candid",
    },
    {
      id: "gal-6",
      url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1200&q=85",
      thumbnail: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
      caption: {
        en: "Radiant Elegance",
        hi: "शोभामयी छटा",
      },
      category: "ceremony",
    },
  ] as GalleryPhoto[],

  initialBlessings: [
    {
      id: "blessing-1",
      name: "Family Elders",
      relation: "Family",
      message: "May Lord Ganesha shower Kuldeep and Vandana with lifelong happiness, health, and endless love.",
      city: "Kushinagar",
      timestamp: "2027-02-01T10:30:00Z",
    },
    {
      id: "blessing-2",
      name: "Friends & Well-wishers",
      relation: "Friends",
      message: "Heartiest congratulations Kuldeep & Vandana! So excited to celebrate all the ceremonies with you both!",
      city: "Uttar Pradesh",
      timestamp: "2027-02-05T14:15:00Z",
    },
  ],
};
