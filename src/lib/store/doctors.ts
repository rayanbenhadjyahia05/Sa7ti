import { readFile, writeFile } from "fs/promises";
import path from "path";

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  city: string;
  phone: string;
  address: string;
}

const DATA_PATH = path.join(process.cwd(), "data", "doctors.json");

async function readData(): Promise<Doctor[]> {
  try {
    const raw = await readFile(DATA_PATH, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeData(doctors: Doctor[]): Promise<void> {
  await writeFile(DATA_PATH, JSON.stringify(doctors, null, 2), "utf-8");
}

export async function getDoctors(): Promise<Doctor[]> {
  return readData();
}

export async function addDoctor(
  doctor: Omit<Doctor, "id">
): Promise<Doctor> {
  const doctors = await readData();
  const newDoctor: Doctor = {
    ...doctor,
    id: crypto.randomUUID(),
  };
  doctors.push(newDoctor);
  await writeData(doctors);
  return newDoctor;
}

export async function updateDoctor(
  id: string,
  updates: Partial<Omit<Doctor, "id">>
): Promise<Doctor | null> {
  const doctors = await readData();
  const index = doctors.findIndex((d) => d.id === id);
  if (index === -1) return null;
  doctors[index] = { ...doctors[index], ...updates };
  await writeData(doctors);
  return doctors[index];
}

export async function deleteDoctor(id: string): Promise<boolean> {
  const doctors = await readData();
  const filtered = doctors.filter((d) => d.id !== id);
  if (filtered.length === doctors.length) return false;
  await writeData(filtered);
  return true;
}
