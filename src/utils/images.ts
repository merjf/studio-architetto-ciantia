// Vite replacement for CRA's dynamic `require()` of images.
// Eager `?url` imports only embed the hashed URL strings in the bundle,
// the images themselves are fetched by the browser on demand.
const toMap = (modules: Record<string, string>, prefix: string) =>
  Object.fromEntries(
    Object.entries(modules).map(([path, url]) => [path.slice(prefix.length), url])
  );

const workImages = toMap(
  import.meta.glob<string>('../assets/images/work/**/*.webp', { eager: true, query: '?url', import: 'default' }),
  '../assets/images/work/'
);
const previewImages = toMap(
  import.meta.glob<string>('../assets/images/previews/*.webp', { eager: true, query: '?url', import: 'default' }),
  '../assets/images/previews/'
);
const homeImages = toMap(
  import.meta.glob<string>('../assets/images/home/*.webp', { eager: true, query: '?url', import: 'default' }),
  '../assets/images/home/'
);

export const workImage = (folder: string, name: string | number) => workImages[`${folder}/${name}.webp`];
export const previewImage = (name: string) => previewImages[`${name}.webp`];
export const homeImage = (index: number) => homeImages[`${index}.webp`];
