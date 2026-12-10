import type { Course } from '../types/course';
import type { AdminUser, AdminStats } from '../types/admin';
import type { PaymentRecord } from '../types/payment';

export interface MockLesson {
  id: number;
  courseId: number;
  title: string;
  videoUrl: string;
  isFree: boolean;
  sequenceNo: number;
}

export const INITIAL_COURSES: Course[] = [
  {
    id: 1,
    targetLanguage: 'Japanese',
    language: 'Language & JLPT',
    category: 'Language & JLPT',
    title: 'Japanese N5 Masterclass',
    description: 'Master basic Hiragana, Katakana, Kanji, and essential grammar for JLPT N5.',
    japaneseTag: '日本語',
    totalLessons: 5,
    freeLessonsCount: 2,
  },
  {
    id: 2,
    targetLanguage: 'Japanese',
    language: 'Culinary & Washoku',
    category: 'Culinary & Washoku',
    title: 'Washoku & Izakaya Culture: Ordering, Etiquette & Ramen',
    description: 'Navigate Tokyo izakayas, ramen shops, and traditional kaiseki dining with confidence and authentic Japanese table manners.',
    japaneseTag: '和食',
    totalLessons: 4,
    freeLessonsCount: 2,
  },
  {
    id: 3,
    targetLanguage: 'Japanese',
    language: 'Travel & Tokyo',
    category: 'Travel & Tokyo',
    title: 'Travel Japan: Shinkansen, IC Cards & Kyoto Shrines',
    description: 'Master Japan Rail passes, Suica/Pasmo transit, konbini life, and polite travel phrases for stress-free exploration.',
    japaneseTag: '旅行',
    totalLessons: 3,
    freeLessonsCount: 2,
  },
  {
    id: 4,
    targetLanguage: 'Japanese',
    language: 'Traditions & Etiquette',
    category: 'Traditions & Etiquette',
    title: 'Japanese Manners: Bowing, Keigo & Tea Ceremony',
    description: 'Understand bowing angles, honorifics (Keigo), onsen etiquette, and the philosophy of Omotenashi hospitality.',
    japaneseTag: '礼儀',
    totalLessons: 3,
    freeLessonsCount: 2,
  },
];

export const INITIAL_LESSONS: MockLesson[] = [
  // Course 1: Japanese N5 Masterclass
  { id: 1, courseId: 1, title: 'Introduction to Japanese Writing: Hiragana Fundamentals', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: true, sequenceNo: 1 },
  { id: 2, courseId: 1, title: 'Basic Greetings & Self Introduction (Hajimemashite)', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: true, sequenceNo: 2 },
  { id: 3, courseId: 1, title: 'Essential Particles: は (wa), を (o), and が (ga)', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: false, sequenceNo: 3 },
  { id: 4, courseId: 1, title: 'Counting & Numbers: 一二三 to Advanced Counters', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: false, sequenceNo: 4 },
  { id: 5, courseId: 1, title: 'Polite Verb Conjugation: ます (Masu) form', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: false, sequenceNo: 5 },

  // Course 2: Culinary & Washoku
  { id: 21, courseId: 2, title: 'Izakaya Survival: Ordering Drinks, Yakitori & Otsumami', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: true, sequenceNo: 1 },
  { id: 22, courseId: 2, title: 'Chopstick Etiquette & Itadakimasu: Essential Table Manners', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: true, sequenceNo: 2 },
  { id: 23, courseId: 2, title: 'Ramen Ticket Machines & Regional Broth Styles Explained', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: false, sequenceNo: 3 },
  { id: 24, courseId: 2, title: 'Kaiseki & Matcha: Seasonal Aesthetics in Japanese Cuisine', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: false, sequenceNo: 4 },

  // Course 3: Travel & Tokyo
  { id: 31, courseId: 3, title: 'Mastering Tokyo Trains: JR Yamanote, Suica & Station Signs', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: true, sequenceNo: 1 },
  { id: 32, courseId: 3, title: 'Konbini Mastery: 7-Eleven, Lawson & Essential Counter Phrases', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: true, sequenceNo: 2 },
  { id: 33, courseId: 3, title: 'Shrine & Temple Etiquette: Temizuya, Omikuji & Respectful Visits', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: false, sequenceNo: 3 },

  // Course 4: Traditions & Etiquette
  { id: 41, courseId: 4, title: 'The Art of Bowing (Ojigi) & Everyday Polite Expressions', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: true, sequenceNo: 1 },
  { id: 42, courseId: 4, title: 'Onsen & Ryokan Etiquette: Bathing Rules & Yukata Wearing', videoUrl: 'https://www.youtube.com/watch?v=6p9Il_j0zjc', isFree: true, sequenceNo: 2 },
  { id: 43, courseId: 4, title: 'Keigo Foundations: Sonkeigo & Kenjougo in Real Life', videoUrl: 'https://www.youtube.com/watch?v=k74yjmfFb_A', isFree: false, sequenceNo: 3 },
];

export const INITIAL_ADMIN_USERS: AdminUser[] = [
  {
    id: 1,
    email: 'admin@nyantaro.jp',
    username: 'Nyantaro Admin',
    subscriptionStatus: 'PRO',
    role: 'ADMIN',
    createdAt: '2026-01-10T09:00:00Z',
    lessonsCompleted: 24,
    coursesEnrolled: 8,
    lastActive: '2026-12-08T12:00:00Z',
  },
  {
    id: 2,
    email: 'sakura.tanaka@example.com',
    username: 'Sakura',
    subscriptionStatus: 'PRO',
    role: 'USER',
    createdAt: '2026-02-14T11:30:00Z',
    lessonsCompleted: 14,
    coursesEnrolled: 4,
    lastActive: '2026-12-07T18:20:00Z',
  },
  {
    id: 3,
    email: 'demo@nyantaro.jp',
    username: 'Demo Student',
    subscriptionStatus: 'FREE',
    role: 'USER',
    createdAt: '2026-03-01T08:15:00Z',
    lessonsCompleted: 3,
    coursesEnrolled: 2,
    lastActive: '2026-12-08T10:45:00Z',
  },
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 1,
    transactionId: 'TXN_DEMO_2026_001',
    amount: 19.99,
    status: 'SUCCESS',
    createdAt: '2026-11-15T10:30:00Z',
  },
];

export function buildAdminStats(
  courses: Course[],
  lessons: MockLesson[],
  users: AdminUser[],
  language?: string
): AdminStats {
  const filteredCourses = language && language !== 'ALL'
    ? courses.filter((c) => (c.targetLanguage || 'Japanese').toLowerCase() === language.toLowerCase())
    : courses;
  const filteredCourseIds = new Set(filteredCourses.map((c) => c.id));
  const filteredLessons = lessons.filter((l) => filteredCourseIds.has(l.courseId));

  const proMembers = users.filter((u) => u.subscriptionStatus === 'PRO').length;
  const freeMembers = users.length - proMembers;
  const totalCompletedLessons = users.reduce((sum, u) => sum + u.lessonsCompleted, 0);

  return {
    activeLanguage: language || 'ALL',
    totalStudents: users.length,
    proMembers,
    freeMembers,
    totalCourses: filteredCourses.length,
    totalLessons: filteredLessons.length,
    totalCompletedLessons,
    monthlyRevenueYen: proMembers * 2900,
    dailyActiveUsers: Math.max(1, Math.round(users.length * 0.75)),
    proConversionRate: users.length ? Math.round((proMembers / users.length) * 100) : 0,
    weeklyTraffic: [
      { day: 'Mon', date: '2026-12-02', visitors: 142, videoViews: 310, signups: 12 },
      { day: 'Tue', date: '2026-12-03', visitors: 168, videoViews: 385, signups: 15 },
      { day: 'Wed', date: '2026-12-04', visitors: 195, videoViews: 420, signups: 19 },
      { day: 'Thu', date: '2026-12-05', visitors: 180, videoViews: 398, signups: 14 },
      { day: 'Fri', date: '2026-12-06', visitors: 224, videoViews: 510, signups: 24 },
      { day: 'Sat', date: '2026-12-07', visitors: 260, videoViews: 590, signups: 28 },
      { day: 'Sun', date: '2026-12-08', visitors: 245, videoViews: 545, signups: 21 },
    ],
    categoryStats: filteredCourses.map((c, idx) => ({
      targetLanguage: c.targetLanguage,
      category: c.language,
      japaneseTag: c.japaneseTag || c.language,
      views: 120 + idx * 35,
      percentage: Math.round(100 / Math.max(1, filteredCourses.length)),
    })),
    languageStats: [
      { language: 'Japanese', nativeName: '日本語', flag: '🇯🇵', coursesCount: courses.filter((c) => c.targetLanguage === 'Japanese').length, lessonsCount: 5, estimatedLearners: 120, sharePercentage: 35 },
      { language: 'Korean', nativeName: '한국어', flag: '🇰🇷', coursesCount: courses.filter((c) => c.targetLanguage === 'Korean').length, lessonsCount: 10, estimatedLearners: 95, sharePercentage: 28 },
      { language: 'Spanish', nativeName: 'Español', flag: '🇪🇸', coursesCount: courses.filter((c) => c.targetLanguage === 'Spanish').length, lessonsCount: 6, estimatedLearners: 70, sharePercentage: 21 },
      { language: 'French', nativeName: 'Français', flag: '🇫🇷', coursesCount: courses.filter((c) => c.targetLanguage === 'French').length, lessonsCount: 6, estimatedLearners: 55, sharePercentage: 16 },
    ],
  };
}
