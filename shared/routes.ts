
import { z } from 'zod';
import { 
  insertScriptSchema, 
  insertShowcaseItemSchema, 
  insertUpdateSchema, 
  insertSocialSchema,
  scripts,
  showcaseItems,
  updates,
  socials
} from './schema';

// ============================================
// API CONTRACT
// ============================================

export const api = {
  scripts: {
    list: {
      method: 'GET' as const,
      path: '/api/scripts',
      responses: {
        200: z.array(z.custom<typeof scripts.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/scripts/:id',
      responses: {
        200: z.custom<typeof scripts.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
  showcase: {
    list: {
      method: 'GET' as const,
      path: '/api/showcase',
      responses: {
        200: z.array(z.custom<typeof showcaseItems.$inferSelect>()),
      },
    },
  },
  updates: {
    list: {
      method: 'GET' as const,
      path: '/api/updates',
      responses: {
        200: z.array(z.custom<typeof updates.$inferSelect>()),
      },
    },
  },
  socials: {
    list: {
      method: 'GET' as const,
      path: '/api/socials',
      responses: {
        200: z.array(z.custom<typeof socials.$inferSelect>()),
      },
    },
  },
};

// ============================================
// HELPER
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
