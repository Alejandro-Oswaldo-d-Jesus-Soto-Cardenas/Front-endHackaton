// src/app/models/corresponsal.model.ts

export interface Corresponsal {
  id?: number;
  name: string;
  surnames: string;
  id_doc: string;
  country: string;
  department: string;
  province: string;
  district: string;
  locality: string;
  status: boolean;
  register_day?: string;
}