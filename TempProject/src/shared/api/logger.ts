export function log(event: Record<string, unknown>) {
  if (DEV) {
    console.info(JSON.stringify(event));
  }
}