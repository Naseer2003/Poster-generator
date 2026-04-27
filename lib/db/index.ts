import Dexie, { type Table } from 'dexie';

export interface Design {
  id?: string;
  name: string;
  data: any; 
  thumbnail?: string;
  width: number;
  height: number;
  updatedAt: number;
  createdAt: number;
}

export interface Asset {
  id?: string;
  name: string;
  type: string;
  data: Blob | string;
  createdAt: number;
}

export interface UserTemplate {
  id?: string;
  name: string;
  data: any;
  thumbnail?: string;
  createdAt: number;
}

export class PosterGenDB extends Dexie {
  designs!: Table<Design>;
  assets!: Table<Asset>;
  userTemplates!: Table<UserTemplate>;

  constructor() {
    super('PosterGenDB');
    this.version(2).stores({
      designs: '++id, name, updatedAt, createdAt',
      assets: '++id, name, type, createdAt',
      userTemplates: '++id, name, createdAt'
    });
  }
}

export const db = new PosterGenDB();

export async function saveDesign(design: Omit<Design, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) {
  const now = Date.now();
  if (design.id) {
    return await db.designs.update(design.id, { ...design, updatedAt: now });
  } else {
    const id = await db.designs.add({ ...design, createdAt: now, updatedAt: now } as Design);
    return id;
  }
}

export async function saveAsTemplate(name: string, data: any, thumbnail?: string) {
  return await db.userTemplates.add({
    name,
    data,
    thumbnail,
    createdAt: Date.now()
  });
}
