interface ParsedChangeRequest {
  title: string;
  details: string;
  pageRef?: string;
  createdAt: number;
}

const CODEC_VERSION = 'v1';
const SEPARATOR = '|||';

export function encodeChangeRequest(
  title: string,
  details: string,
  pageRef?: string
): string {
  const data: ParsedChangeRequest = {
    title,
    details,
    pageRef,
    createdAt: Date.now(),
  };

  return `${CODEC_VERSION}${SEPARATOR}${JSON.stringify(data)}`;
}

export function decodeChangeRequest(description: string): ParsedChangeRequest {
  try {
    if (description.startsWith(`${CODEC_VERSION}${SEPARATOR}`)) {
      const jsonPart = description.substring(`${CODEC_VERSION}${SEPARATOR}`.length);
      return JSON.parse(jsonPart);
    }
  } catch (error) {
    console.warn('Failed to parse change request, using fallback', error);
  }

  return {
    title: 'Legacy Request',
    details: description,
    createdAt: 0,
  };
}
