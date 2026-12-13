export type Colour = { name: string; hex: `#${string}` };
export type Palette = readonly [Colour, Colour, Colour, Colour, Colour];

export interface ReferenceImage {
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  credit: string;
  sourceUrl?: string;
  licenceUrl?: string;
  licence?: string;
}

export interface BriefText {
  title: string;
  subject: string;
  palette: Palette;
  mood: string;
  challenge?: string;
}

export interface Inspiration extends BriefText {
  id: string;
  referenceImage: ReferenceImage;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function isText(value: unknown, max: number): value is string {
  return (
    typeof value === 'string' && value.trim().length > 0 && value.length <= max
  );
}

export function isHttps(value: unknown, host?: string): value is string {
  if (!isText(value, 2048)) return false;
  try {
    const url = new URL(value);
    return (
      url.protocol === 'https:' &&
      !url.username &&
      !url.password &&
      !url.port &&
      (!host || url.hostname === host)
    );
  } catch {
    return false;
  }
}

export function isBriefText(value: unknown): value is BriefText {
  if (!isRecord(value)) return false;
  const { title, subject, mood, challenge, palette } = value;
  return (
    isText(title, 75) &&
    isText(subject, 480) &&
    isText(mood, 120) &&
    (challenge === undefined || isText(challenge, 240)) &&
    Array.isArray(palette) &&
    palette.length === 5 &&
    palette.every(
      (colour: unknown) =>
        isRecord(colour) &&
        isText(colour.name, 32) &&
        typeof colour.hex === 'string' &&
        /^#[0-9a-f]{6}$/i.test(colour.hex),
    ) &&
    new Set(palette.map((colour: Colour) => colour.hex.toUpperCase())).size ===
      5
  );
}

/** Keep local image metadata authoritative. Remote photographs come from a known provider. */
export function readInspiration(
  value: unknown,
  local: Inspiration,
): Inspiration | undefined {
  if (
    !isRecord(value) ||
    value.id !== local.id ||
    !isRecord(value.referenceImage)
  )
    return;
  const { referenceImage } = value;
  if (!isBriefText(value)) return;

  if (referenceImage.src === local.referenceImage.src) {
    return { ...value, id: local.id, referenceImage: local.referenceImage };
  }

  const { src, alt, width, height, credit, sourceUrl, licence, licenceUrl } =
    referenceImage;
  const imageUrl = isHttps(src, 'upload.wikimedia.org') && new URL(src);
  if (
    !imageUrl ||
    !imageUrl.pathname.startsWith('/wikipedia/commons/') ||
    !isText(alt, 240) ||
    !isText(credit, 150) ||
    typeof width !== 'number' ||
    !Number.isInteger(width) ||
    width < 1 ||
    width > 2400 ||
    typeof height !== 'number' ||
    !Number.isInteger(height) ||
    height < 1 ||
    height > 3200 ||
    !isHttps(sourceUrl, 'commons.wikimedia.org') ||
    !isText(licence, 45) ||
    !isHttps(licenceUrl, 'creativecommons.org')
  )
    return;
  return {
    ...value,
    id: local.id,
    referenceImage: {
      src: imageUrl.href,
      alt,
      width,
      height,
      credit,
      sourceUrl,
      licence,
      licenceUrl,
    },
  };
}
