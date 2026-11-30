import type { Ionicons } from '@expo/vector-icons';
import type { StringKey } from '../i18n';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// Οδηγός για συγκεκριμένη υπηρεσία: βήματα και η επίσημη σελίδα όπου γίνεται η ακύρωση.
// Ελέγχθηκαν στις επίσημες σελίδες βοήθειας τον Νοέμβριο 2026.
export type ServiceCancelGuide = { url: string; steps: StringKey[]; note?: StringKey };

export const SERVICE_CANCEL_GUIDES: Record<string, ServiceCancelGuide> = {
  netflix: {
    url: 'https://www.netflix.com/youraccount',
    steps: ['cancel.netflix1', 'cancel.netflix2', 'cancel.netflix3'],
    note: 'cancel.netflixNote',
  },
  spotify: {
    url: 'https://www.spotify.com/account/',
    steps: ['cancel.spotify1', 'cancel.spotify2', 'cancel.spotify3'],
    note: 'cancel.spotifyNote',
  },
  disney: {
    url: 'https://www.disneyplus.com/account',
    steps: ['cancel.disney1', 'cancel.disney2', 'cancel.disney3'],
    note: 'cancel.disneyNote',
  },
  youtube: {
    url: 'https://www.youtube.com/paid_memberships',
    steps: ['cancel.youtube1', 'cancel.youtube2', 'cancel.youtube3'],
    note: 'cancel.youtubeNote',
  },
};

// Ο γενικός οδηγός: από πού ακυρώνεται μια συνδρομή, ανάλογα με το ποιος σε χρεώνει.
export type CancelRoute = {
  icon: IconName;
  title: StringKey;
  body: StringKey;
  action?: { label: StringKey; url: string };
};

export const CANCEL_ROUTES: CancelRoute[] = [
  { icon: 'globe-outline', title: 'cancel.websiteTitle', body: 'cancel.websiteBody' },
  {
    icon: 'logo-google-playstore',
    title: 'cancel.playTitle',
    body: 'cancel.playBody',
    action: {
      label: 'cancel.playAction',
      url: 'https://play.google.com/store/account/subscriptions',
    },
  },
  { icon: 'logo-apple', title: 'cancel.iphoneTitle', body: 'cancel.iphoneBody' },
  { icon: 'phone-portrait-outline', title: 'cancel.providerTitle', body: 'cancel.providerBody' },
  { icon: 'barbell-outline', title: 'cancel.offlineTitle', body: 'cancel.offlineBody' },
];

export const CANCEL_TIPS: StringKey[] = [
  'cancel.tipUninstall',
  'cancel.tipAccess',
  'cancel.tipOffers',
  'cancel.tipEmail',
  'cancel.tipTsepaki',
];
