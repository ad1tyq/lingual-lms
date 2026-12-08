import { ApiError } from '../api/client';
import {
  INITIAL_ADMIN_USERS,
  INITIAL_COURSES,
  INITIAL_LESSONS,
  INITIAL_PAYMENTS,
  buildAdminStats,
  type MockLesson,
} from './mockData';
import type { Course, CreateCourseData, CreateLessonData } from '../types/course';
import type { LessonDetail, LessonSummary } from '../types/lesson';
import type { AuthResponse, User } from '../types/user';
import type { CourseProgress, ProgressResponse } from '../types/progress';
import type { CheckoutRequest, CheckoutResponse, PaymentRecord } from '../types/payment';
import type { AdminUser } from '../types/admin';

const STORAGE_KEYS = {
  COURSES: 'nyantaro_mock_courses',
  LESSONS: 'nyantaro_mock_lessons',
  USERS: 'nyantaro_mock_users',
  PAYMENTS: 'nyantaro_mock_payments',
  COMPLETED: 'nyantaro_mock_completed_lessons',
  CURRENT_USER: 'nyantaro_mock_current_user',
};

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function getCurrentUser(): User | null {
  return loadState<User | null>(STORAGE_KEYS.CURRENT_USER, null);
}

function parseBody<T>(body?: BodyInit | null): T {
  if (!body || typeof body !== 'string') return {} as T;
  try {
    return JSON.parse(body) as T;
  } catch {
    return {} as T;
  }
}

export async function handleMockRequest<T>(
  endpoint: string,
  options: { method?: string; params?: Record<string, string | number | boolean | undefined>; body?: BodyInit | null } = {}
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const path = endpoint.split('?')[0];

  // Auth: Register
  if (path === '/api/auth/register' && method === 'POST') {
    const { email = 'student@nyantaro.jp' } = parseBody<{ email?: string; password?: string }>(options.body);
    const users = loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS);
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    const user: AdminUser = existing || {
      id: Date.now(),
      email,
      username: email.split('@')[0],
      subscriptionStatus: 'FREE',
      role: email.toLowerCase().includes('admin') ? 'ADMIN' : 'USER',
      createdAt: new Date().toISOString(),
      lessonsCompleted: 0,
      coursesEnrolled: 1,
      lastActive: new Date().toISOString(),
    };
    if (!existing) {
      saveState(STORAGE_KEYS.USERS, [...users, user]);
    }
    const currentUser: User = {
      id: user.id,
      email: user.email,
      username: user.username,
      subscriptionStatus: user.subscriptionStatus,
      role: user.role,
      createdAt: user.createdAt,
    };
    saveState(STORAGE_KEYS.CURRENT_USER, currentUser);
    const res: AuthResponse = {
      token: `mock-jwt-token-${user.id}`,
      tokenType: 'Bearer',
      userId: user.id,
      email: user.email,
      username: user.username,
      subscriptionStatus: user.subscriptionStatus,
      role: user.role,
    };
    return res as T;
  }

  // Auth: Login
  if (path === '/api/auth/login' && method === 'POST') {
    const { email = 'demo@nyantaro.jp' } = parseBody<{ email?: string; password?: string }>(options.body);
    const users = loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS);
    let user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user) {
      const isAdmin = email.toLowerCase().includes('admin');
      user = {
        id: Date.now(),
        email,
        username: email.split('@')[0],
        subscriptionStatus: isAdmin ? 'PRO' : 'FREE',
        role: isAdmin ? 'ADMIN' : 'USER',
        createdAt: new Date().toISOString(),
        lessonsCompleted: 0,
        coursesEnrolled: 1,
        lastActive: new Date().toISOString(),
      };
      saveState(STORAGE_KEYS.USERS, [...users, user]);
    }
    const currentUser: User = {
      id: user.id,
      email: user.email,
      username: user.username,
      subscriptionStatus: user.subscriptionStatus,
      role: user.role,
      createdAt: user.createdAt,
    };
    saveState(STORAGE_KEYS.CURRENT_USER, currentUser);
    const res: AuthResponse = {
      token: `mock-jwt-token-${user.id}`,
      tokenType: 'Bearer',
      userId: user.id,
      email: user.email,
      username: user.username,
      subscriptionStatus: user.subscriptionStatus,
      role: user.role,
    };
    return res as T;
  }

  // Auth: Current User
  if (path === '/api/users/me' && method === 'GET') {
    const user = getCurrentUser();
    if (!user) {
      window.dispatchEvent(new CustomEvent('auth:unauthorized'));
      throw new ApiError('Unauthorized', 401);
    }
    return user as T;
  }

  // Courses: Languages
  if (path === '/api/courses/languages' && method === 'GET') {
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const langs = Array.from(new Set(courses.map((c) => c.targetLanguage || 'Japanese')));
    return langs as T;
  }

  // Courses: List
  if (path === '/api/courses' && method === 'GET') {
    let courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
    const { category, targetLanguage } = options.params || {};
    if (targetLanguage && targetLanguage !== 'ALL') {
      courses = courses.filter(
        (c) => (c.targetLanguage || 'Japanese').toLowerCase() === String(targetLanguage).toLowerCase()
      );
    }
    if (category && category !== 'ALL') {
      courses = courses.filter(
        (c) => c.language.toLowerCase() === String(category).toLowerCase() || c.category?.toLowerCase() === String(category).toLowerCase()
      );
    }
    const enriched = courses.map((c) => {
      const courseLessons = lessons.filter((l) => l.courseId === c.id);
      return {
        ...c,
        totalLessons: courseLessons.length,
        freeLessonsCount: courseLessons.filter((l) => l.isFree).length,
      };
    });
    return enriched as T;
  }

  // Courses: Create
  if (path === '/api/courses' && method === 'POST') {
    const data = parseBody<CreateCourseData>(options.body);
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const newCourse: Course = {
      id: Date.now(),
      targetLanguage: data.targetLanguage || 'Japanese',
      language: data.category,
      category: data.category,
      title: data.title,
      description: data.description,
      japaneseTag: data.japaneseTag || data.category,
      totalLessons: 0,
      freeLessonsCount: 0,
    };
    saveState(STORAGE_KEYS.COURSES, [...courses, newCourse]);
    return newCourse as T;
  }

  // Courses: Single / Update / Delete
  const courseMatch = path.match(/^\/api\/courses\/(\d+)$/);
  if (courseMatch) {
    const courseId = Number(courseMatch[1]);
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);

    if (method === 'GET') {
      const course = courses.find((c) => c.id === courseId);
      if (!course) throw new ApiError('Course not found', 404);
      const courseLessons = lessons.filter((l) => l.courseId === courseId);
      return {
        ...course,
        totalLessons: courseLessons.length,
        freeLessonsCount: courseLessons.filter((l) => l.isFree).length,
      } as T;
    }

    if (method === 'PUT') {
      const data = parseBody<CreateCourseData>(options.body);
      const updated = courses.map((c) =>
        c.id === courseId
          ? {
              ...c,
              targetLanguage: data.targetLanguage || c.targetLanguage,
              language: data.category || c.language,
              category: data.category || c.category,
              title: data.title,
              description: data.description,
              japaneseTag: data.japaneseTag ?? c.japaneseTag,
            }
          : c
      );
      saveState(STORAGE_KEYS.COURSES, updated);
      const found = updated.find((c) => c.id === courseId);
      if (!found) throw new ApiError('Course not found', 404);
      return found as T;
    }

    if (method === 'DELETE') {
      saveState(STORAGE_KEYS.COURSES, courses.filter((c) => c.id !== courseId));
      saveState(STORAGE_KEYS.LESSONS, lessons.filter((l) => l.courseId !== courseId));
      return {} as T;
    }
  }

  // Course Lessons: List / Create
  const courseLessonsMatch = path.match(/^\/api\/courses\/(\d+)\/lessons$/);
  if (courseLessonsMatch) {
    const courseId = Number(courseLessonsMatch[1]);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const user = getCurrentUser();
    const isPro = user?.subscriptionStatus === 'PRO';
    const completedIds = loadState<number[]>(STORAGE_KEYS.COMPLETED, []);

    if (method === 'GET') {
      const result: LessonSummary[] = lessons
        .filter((l) => l.courseId === courseId)
        .sort((a, b) => a.sequenceNo - b.sequenceNo)
        .map((l) => {
          const locked = !l.isFree && !isPro;
          return {
            id: l.id,
            courseId: l.courseId,
            title: l.title,
            sequenceNo: l.sequenceNo,
            free: l.isFree,
            locked,
            videoUrl: locked ? null : l.videoUrl,
            completed: completedIds.includes(l.id),
          };
        });
      return result as T;
    }

    if (method === 'POST') {
      const data = parseBody<CreateLessonData>(options.body);
      const courseLessons = lessons.filter((l) => l.courseId === courseId);
      const newLesson: MockLesson = {
        id: Date.now(),
        courseId,
        title: data.title,
        videoUrl: data.videoUrl,
        isFree: data.isFree,
        sequenceNo: data.sequenceNo || courseLessons.length + 1,
      };
      saveState(STORAGE_KEYS.LESSONS, [...lessons, newLesson]);
      const course = courses.find((c) => c.id === courseId);
      const detail: LessonDetail = {
        id: newLesson.id,
        courseId,
        courseTitle: course?.title || 'Course',
        title: newLesson.title,
        sequenceNo: newLesson.sequenceNo,
        free: newLesson.isFree,
        videoUrl: newLesson.videoUrl,
        completed: false,
      };
      return detail as T;
    }
  }

  // Lesson: Get / Delete
  const lessonMatch = path.match(/^\/api\/lessons\/(\d+)$/);
  if (lessonMatch) {
    const lessonId = Number(lessonMatch[1]);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);

    if (method === 'GET') {
      const lesson = lessons.find((l) => l.id === lessonId);
      if (!lesson) throw new ApiError('Lesson not found', 404);
      const user = getCurrentUser();
      const isPro = user?.subscriptionStatus === 'PRO';
      if (!lesson.isFree && !isPro) {
        const msg = 'Subscription Required: Upgrade to PRO to access this lesson.';
        window.dispatchEvent(new CustomEvent('auth:subscription-required', { detail: { message: msg } }));
        throw new ApiError(msg, 403, 'Subscription Required');
      }
      const completedIds = loadState<number[]>(STORAGE_KEYS.COMPLETED, []);
      const course = courses.find((c) => c.id === lesson.courseId);
      const detail: LessonDetail = {
        id: lesson.id,
        courseId: lesson.courseId,
        courseTitle: course?.title || 'Course',
        title: lesson.title,
        sequenceNo: lesson.sequenceNo,
        free: lesson.isFree,
        videoUrl: lesson.videoUrl,
        completed: completedIds.includes(lesson.id),
      };
      return detail as T;
    }

    if (method === 'DELETE') {
      saveState(STORAGE_KEYS.LESSONS, lessons.filter((l) => l.id !== lessonId));
      return {} as T;
    }
  }

  // Progress: Complete lesson
  const completeMatch = path.match(/^\/api\/progress\/(\d+)\/complete$/);
  if (completeMatch && method === 'POST') {
    const lessonId = Number(completeMatch[1]);
    const completedIds = loadState<number[]>(STORAGE_KEYS.COMPLETED, []);
    if (!completedIds.includes(lessonId)) {
      saveState(STORAGE_KEYS.COMPLETED, [...completedIds, lessonId]);
    }
    const res: ProgressResponse = {
      lessonId,
      completed: true,
      lastWatchedAt: new Date().toISOString(),
    };
    return res as T;
  }

  // Progress: Course progress
  const courseProgressMatch = path.match(/^\/api\/progress\/courses\/(\d+)$/);
  if (courseProgressMatch && method === 'GET') {
    const courseId = Number(courseProgressMatch[1]);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
    const courseLessons = lessons.filter((l) => l.courseId === courseId);
    const completedIds = loadState<number[]>(STORAGE_KEYS.COMPLETED, []);
    const completedInCourse = courseLessons.filter((l) => completedIds.includes(l.id)).map((l) => l.id);
    const total = courseLessons.length;
    const completedCount = completedInCourse.length;
    const res: CourseProgress = {
      courseId,
      totalLessons: total,
      completedLessons: completedCount,
      completionPercentage: total > 0 ? Math.round((completedCount / total) * 100) : 0,
      completedLessonIds: completedInCourse,
    };
    return res as T;
  }

  // Payments: Checkout
  if (path === '/api/payments/checkout' && method === 'POST') {
    const data = parseBody<CheckoutRequest>(options.body);
    const payments = loadState<PaymentRecord[]>(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
    const txnId = `TXN_${Date.now()}`;
    const amount = data.amount || 2900;
    const newPayment: PaymentRecord = {
      id: Date.now(),
      transactionId: txnId,
      amount,
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    };
    saveState(STORAGE_KEYS.PAYMENTS, [newPayment, ...payments]);
    const res: CheckoutResponse = {
      transactionId: txnId,
      amount,
      status: 'PENDING',
      message: 'Checkout initiated. Complete payment via webhook simulator.',
      webhookSimulatorUrl: '/api/payments/webhook',
    };
    return res as T;
  }

  // Payments: Webhook
  if (path === '/api/payments/webhook' && method === 'POST') {
    const { transaction_id, status } = parseBody<{ transaction_id: string; status: string }>(options.body);
    const payments = loadState<PaymentRecord[]>(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
    let updatedRecord: PaymentRecord | undefined;
    const nextPayments = payments.map((p) => {
      if (p.transactionId === transaction_id) {
        updatedRecord = { ...p, status: status === 'SUCCESS' ? 'SUCCESS' : 'FAILED' };
        return updatedRecord;
      }
      return p;
    });
    saveState(STORAGE_KEYS.PAYMENTS, nextPayments);

    if (status === 'SUCCESS') {
      const currentUser = getCurrentUser();
      if (currentUser) {
        const upgraded: User = { ...currentUser, subscriptionStatus: 'PRO' };
        saveState(STORAGE_KEYS.CURRENT_USER, upgraded);
        const users = loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS);
        saveState(
          STORAGE_KEYS.USERS,
          users.map((u) => (u.id === currentUser.id ? { ...u, subscriptionStatus: 'PRO' } : u))
        );
      }
    }

    return (updatedRecord || {
      id: Date.now(),
      transactionId: transaction_id,
      amount: 2900,
      status: 'SUCCESS',
      createdAt: new Date().toISOString(),
    }) as T;
  }

  // Payments: History
  if (path === '/api/payments/history' && method === 'GET') {
    const payments = loadState<PaymentRecord[]>(STORAGE_KEYS.PAYMENTS, INITIAL_PAYMENTS);
    return payments as T;
  }

  // Admin: Stats
  if (path === '/api/admin/stats' && method === 'GET') {
    const courses = loadState<Course[]>(STORAGE_KEYS.COURSES, INITIAL_COURSES);
    const lessons = loadState<MockLesson[]>(STORAGE_KEYS.LESSONS, INITIAL_LESSONS);
    const users = loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS);
    const language = options.params?.language ? String(options.params.language) : undefined;
    return buildAdminStats(courses, lessons, users, language) as T;
  }

  // Admin: Users
  if (path === '/api/admin/users' && method === 'GET') {
    return loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS) as T;
  }

  // Admin: Update User Subscription
  const adminSubMatch = path.match(/^\/api\/admin\/users\/(\d+)\/subscription$/);
  if (adminSubMatch && method === 'PUT') {
    const userId = Number(adminSubMatch[1]);
    const { subscriptionStatus } = parseBody<{ subscriptionStatus: 'FREE' | 'PRO' }>(options.body);
    const users = loadState<AdminUser[]>(STORAGE_KEYS.USERS, INITIAL_ADMIN_USERS);
    let updatedUser: AdminUser | undefined;
    const nextUsers = users.map((u) => {
      if (u.id === userId) {
        updatedUser = { ...u, subscriptionStatus };
        return updatedUser;
      }
      return u;
    });
    saveState(STORAGE_KEYS.USERS, nextUsers);
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
      saveState(STORAGE_KEYS.CURRENT_USER, { ...currentUser, subscriptionStatus });
    }
    if (!updatedUser) throw new ApiError('User not found', 404);
    return updatedUser as T;
  }

  throw new ApiError(`Mock endpoint not found: ${method} ${path}`, 404);
}
