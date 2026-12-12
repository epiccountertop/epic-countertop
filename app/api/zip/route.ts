import { locate, ZipError } from "../../../lib/zip";
export async function GET(request: Request) {
  try {
    return Response.json(
      await locate(new URL(request.url).searchParams.get("zip") || ""),
    );
  } catch (e) {
    return Response.json(
      {
        error:
          e instanceof ZipError
            ? e.message
            : "Please try the ZIP lookup again.",
      },
      { status: e instanceof ZipError ? e.status : 503 },
    );
  }
}
