/** "Undoing a rise of r%" -> "undoing-a-rise-of-r" */
export const anchor = (heading: string) =>
  heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
