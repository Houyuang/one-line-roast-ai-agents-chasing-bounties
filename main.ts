// main.ts — runner for the one-line roast entry.
// Reads the sibling entry.txt and writes its contents to stdout verbatim.

const ENTRY_FILE = "entry.txt";

function entryPath(): string {
  // Resolve entry.txt relative to this module, not the caller's cwd.
  return new URL(`./${ENTRY_FILE}`, import.meta.url).pathname;
}

async function loadEntry(): Promise<string> {
  return await Deno.readTextFile(entryPath());
}

async function main(): Promise<void> {
  try {
    const entryText = await loadEntry();
    const outputBytes = new TextEncoder().encode(entryText);
    await Deno.stdout.write(outputBytes);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`error: could not read ${ENTRY_FILE}: ${message}`);
    Deno.exit(1);
  }
}

if (import.meta.main) {
  await main();
}
