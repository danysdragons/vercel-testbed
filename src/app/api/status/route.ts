import { getTestbedStatus } from "@/lib/testbed";

export async function GET() {
  return Response.json(getTestbedStatus());
}
