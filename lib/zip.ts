import zipData from "./florida-zips.json";
import nationalZipMask from "./outside-florida-mask.json";
// One bit per five-digit code marks an assigned US ZIP outside Florida (GeoNames).
const assignedOutsideFlorida = Buffer.from(nationalZipMask, "base64");
function knownOutsideFlorida(zip: string) {
  const code = Number(zip);
  return (assignedOutsideFlorida[Math.floor(code / 8)] & (1 << (code % 8))) !== 0;
}
const florida: Record<string, string> = zipData;
export class ZipError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function locate(zip: string) {
  if (!/^\d{5}$/.test(zip))
    throw new ZipError("Enter a five-digit US ZIP code.", 400);
  let city = florida[zip];
  if (!city && knownOutsideFlorida(zip))
    throw new ZipError(
      "We currently serve Florida. Please enter the ZIP code of your Florida project.",
      422,
    );
  if (!city) {
    let response: Response;
    try {
      response = await fetch("https://api.zippopotam.us/us/" + zip, {
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 86400 },
      });
    } catch {
      throw new ZipError(
        "ZIP lookup is temporarily unavailable. Please try again.",
        503,
      );
    }
    if (response.status === 404)
      throw new ZipError(
        "We could not find that ZIP code. Check all five digits.",
        422,
      );
    if (!response.ok)
      throw new ZipError(
        "ZIP lookup is temporarily unavailable. Please try again.",
        503,
      );
    const data = await response.json();
    const place = data.places?.find(
      (p: Record<string, string>) => p["state abbreviation"] === "FL",
    );
    if (!place)
      throw new ZipError(
        "We currently serve Florida. Please enter the ZIP code of your Florida project.",
        422,
      );
    city = String(place["place name"]);
  }
  const exclude = (process.env.EXCLUDED_FL_ZIPS || "")
    .split(",")
    .map((x) => x.trim());
  if (exclude.includes(zip))
    throw new ZipError(
      "This ZIP code is outside our current installation area.",
      422,
    );
  return { zip, city, state: "FL" };
}
