import { redirect } from "next/navigation";
type Props = { searchParams: Promise<{ returnTo?: string | string[] }> };
export default async function CoursesPage({ searchParams }: Props) {
  const { returnTo } = await searchParams;
  let decoded = "";
  if (typeof returnTo === "string") {
    try {
      decoded = decodeURIComponent(returnTo);
    } catch {
      decoded = "";
    }
  }
  const safe =
    typeof returnTo === "string" &&
    returnTo.startsWith("/") &&
    !returnTo.startsWith("//") &&
    decoded.startsWith("/") &&
    !decoded.startsWith("//") &&
    !decoded.includes("\\") &&
    Array.from(decoded).every(
      (ch) => ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) !== 127,
    );
  redirect(safe && typeof returnTo === "string" ? returnTo : "/catalog");
}
