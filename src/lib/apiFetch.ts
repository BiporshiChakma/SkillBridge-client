
import { cookies } from "next/headers";

interface ApiFetchOptions
  extends RequestInit {
  authenticated?: boolean;
}

export async function apiFetch<T>(
  url: string,
  options: ApiFetchOptions = {}
): Promise<T> {
  const {
    authenticated = true,
    ...fetchOptions
  } = options;

  const headers = new Headers(
    fetchOptions.headers
  );

  headers.set("Content-Type", "application/json");

  if (authenticated) {
    const cookieStore = await cookies();

    const cookieHeader =
      cookieStore.toString();

    if (cookieHeader) {
      headers.set("Cookie", cookieHeader);
    }
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers,
    cache: "no-store",
  });

  const contentType =
    response.headers.get("content-type");

  let data: any;

  if (
    contentType?.includes("application/json")
  ) {
    data = await response.json();
  } else {
    const text = await response.text();

    data = {
      success: false,
      message: text || "Unknown server error",
    };
  }

  if (!response.ok) {
    throw new Error(
      data?.message ||
        `Request failed (${response.status})`
    );
  }

  return data;
}

