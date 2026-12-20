export function openRouterProviderError(
  model: string,
  status: number,
  json: any,
  text: string,
): string {
  const detail = json?.error?.message ?? text ?? "Unknown provider error";
  return `OpenRouter error for ${model}: ${status} - ${String(detail)}`;
}
