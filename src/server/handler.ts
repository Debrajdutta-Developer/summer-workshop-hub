// @ts-expect-error - dist folder might not exist during dev or build-time linting
import { fetch } from "../../../dist/server/server.js";

export default async function handler(request: Request) {
  console.log(`[server] Handling request: ${request.url}`);
  try {
    const response = await fetch(request);
    console.log(`[server] Response status: ${response.status}`);
    return response;
  } catch (error) {
    console.error(`[server] Catch-all error:`, error);
    return new Response("Internal Server Error", { status: 500 });
  }
}
