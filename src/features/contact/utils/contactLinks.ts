import { mailtoUrl, whatsappUrl } from "../data/channels";

export const buildMessage = (greeting: string, message: string) => `${greeting}\n\n${message.trim()}`;

// `encodeURIComponent` on purpose: URLSearchParams writes spaces as "+", which email apps show as is.
// It throws on half of an emoji, so those are replaced first.
const encode = (text: string) => encodeURIComponent(text.replace(/\p{Surrogate}/gu, "\uFFFD"));

export const buildWhatsappLink = (text: string) => `${whatsappUrl}?text=${encode(text)}`;

/** Email needs CRLF line breaks (RFC 6068). */
export const buildEmailLink = (subject: string, body: string) => {
  const crlfBody = body.replace(/\r?\n/g, "\r\n");
  return `${mailtoUrl}?subject=${encode(subject)}&body=${encode(crlfBody)}`;
};
