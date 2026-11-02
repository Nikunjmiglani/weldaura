// All site images resolve through here.
// Default: the original WordPress uploads on weldaura.com.
// After `npm run images`, set NEXT_PUBLIC_IMG_BASE=/images to self-host them.
export const IMG_BASE =
  process.env.NEXT_PUBLIC_IMG_BASE ?? "https://weldaura.com/wp-content/uploads/2025/11";

export const img = (file: string) => `${IMG_BASE}/${file}`;
