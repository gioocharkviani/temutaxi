import { getPublicCars } from "@/lib/public-data";

/** The official car list, loaded by the car checker and the registration form only when they need it. */
export async function GET() {
  return Response.json(await getPublicCars());
}
