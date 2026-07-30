import { NextResponse } from "next/server";
import { getDoctors, addDoctor } from "@/lib/store/doctors";
import { verifySession } from "@/lib/auth";

export async function GET() {
  const doctors = await getDoctors();
  return NextResponse.json(doctors);
}

export async function POST(request: Request) {
  const isAdmin = await verifySession();
  if (!isAdmin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, specialty, city, phone, address } = body;

    if (!name || !specialty || !city) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const doctor = await addDoctor({
      name,
      specialty,
      city,
      phone: phone || "",
      address: address || "",
    });

    return NextResponse.json(doctor, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
