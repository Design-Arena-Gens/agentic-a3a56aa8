import { NextResponse } from "next/server";
import { generateOutreachPlan, type PersonaInput } from "@/lib/strategies";

export async function POST(request: Request) {
  const data = (await request.json()) as Partial<PersonaInput>;

  if (!data.vertical || !data.channels || data.channels.length === 0) {
    return NextResponse.json(
      { error: "Vertical and at least one channel are required." },
      { status: 400 }
    );
  }

  const payload: PersonaInput = {
    vertical: data.vertical ?? "",
    ticketSize: data.ticketSize ?? "mid",
    salesModel: data.salesModel ?? "calls",
    painfulProblem: data.painfulProblem ?? "",
    geography: data.geography ?? "",
    channels: data.channels as PersonaInput["channels"]
  };

  const plan = generateOutreachPlan(payload);

  return NextResponse.json(plan);
}
