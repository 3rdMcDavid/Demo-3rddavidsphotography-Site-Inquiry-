import * as fs from 'fs';
import * as path from 'path';
import type { Inquiry } from './types';

type InquiryInput = Omit<Inquiry, 'id' | 'status' | 'created_at'>;

interface Store {
  inquiries: Inquiry[];
  nextId: number;
}

const SEED_INQUIRY: InquiryInput = {
  name: 'Sarah Mitchell',
  phone: '+1 (555) 203-8847',
  email: 'sarah.mitchell@email.com',
  event_type: 'Wedding',
  event_date: '2026-08-15',
  how_they_heard: 'Instagram',
};

export function createDb(filePath: string) {
  const inMemory = filePath === ':memory:';

  // In-memory store (used for tests)
  let memStore: Store = { inquiries: [], nextId: 1 };

  function readStore(): Store {
    if (inMemory) return memStore;
    if (!fs.existsSync(filePath)) {
      return { inquiries: [], nextId: 1 };
    }
    try {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw) as Store;
    } catch {
      return { inquiries: [], nextId: 1 };
    }
  }

  function writeStore(store: Store): void {
    if (inMemory) {
      memStore = store;
      return;
    }
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(filePath, JSON.stringify(store, null, 2), 'utf-8');
  }

  return {
    seed(): void {
      const store = readStore();
      if (store.inquiries.length === 0) {
        const inquiry: Inquiry = {
          id: store.nextId,
          ...SEED_INQUIRY,
          status: 'new',
          created_at: new Date().toISOString(),
        };
        store.inquiries.push(inquiry);
        store.nextId += 1;
        writeStore(store);
      }
    },

    getAllInquiries(): Inquiry[] {
      const store = readStore();
      // Return newest first (highest id first)
      return [...store.inquiries].sort((a, b) => b.id - a.id);
    },

    insertInquiry(data: InquiryInput): Inquiry {
      const store = readStore();
      const inquiry: Inquiry = {
        id: store.nextId,
        ...data,
        status: 'new',
        created_at: new Date().toISOString(),
      };
      store.inquiries.push(inquiry);
      store.nextId += 1;
      writeStore(store);
      return inquiry;
    },

    markContacted(id: number): void {
      const store = readStore();
      const inquiry = store.inquiries.find((i) => i.id === id);
      if (inquiry) {
        inquiry.status = 'contacted';
        writeStore(store);
      }
    },
  };
}

// Singleton for production use
// Lazily initialise so that importing this module in tests (which only use
// createDb(':memory:')) does not perform any file I/O.
let _db: ReturnType<typeof createDb> | undefined;

export const db: ReturnType<typeof createDb> = new Proxy(
  {} as ReturnType<typeof createDb>,
  {
    get(_target, prop: string) {
      if (!_db) {
        _db = createDb(path.join(process.cwd(), 'data', 'inquiries.json'));
        _db.seed();
      }
      return _db[prop as keyof ReturnType<typeof createDb>];
    },
  }
);
