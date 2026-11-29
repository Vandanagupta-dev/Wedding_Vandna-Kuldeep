export type Language = 'en' | 'hi';

export type Theme = 'light' | 'dark';

export interface EventDetail {
  id: string;
  emoji?: string;
  name: {
    en: string;
    hi: string;
  };
  subtitle: {
    en: string;
    hi: string;
  };
  date: string; // ISO format or formatted
  displayDate: {
    en: string;
    hi: string;
  };
  time: {
    en: string;
    hi: string;
  };
  venue: {
    en: string;
    hi: string;
  };
  address: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  dressCode: {
    en: string;
    hi: string;
  };
  dressCodeColorHex: string;
  iconName: string;
  mapUrl: string;
  calendarEvent: {
    title: string;
    description: string;
    location: string;
    startTime: string; // ISO
    endTime: string;   // ISO
  };
}

export interface StoryMilestone {
  year: string;
  title: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  image: string;
  location?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  thumbnail: string;
  caption: {
    en: string;
    hi: string;
  };
  category: 'all' | 'pre-wedding' | 'ceremony' | 'reception' | 'candid';
  width?: number;
  height?: number;
}

export interface RSVPFormData {
  guestName: string;
  phoneNumber: string;
  email: string;
  attendeesCount: number;
  selectedEvents: string[];
  foodPreference: 'vegetarian' | 'jain' | 'non-vegetarian' | 'all';
  attendanceStatus: 'attending' | 'regret';
  message?: string;
}

export interface StoredRSVP extends RSVPFormData {
  id: string;
  submittedAt: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  relation: string;
  message: string;
  city?: string;
  timestamp: string;
  avatarSeed?: string;
}
