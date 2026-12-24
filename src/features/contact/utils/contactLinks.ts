import { contactInfo, mailtoUrl, whatsappUrl } from "@/common/data/contact";

export const buildMessage = (greeting: string, message: string) => `${greeting}\n\n${message.trim()}`;

// `encodeURIComponent` on purpose: URLSearchParams writes spaces as "+", which email apps show as is.
// It throws on half of an emoji, so those are replaced first.
const encode = (text: string) => encodeURIComponent(text.replace(/\p{Surrogate}/gu, "\uFFFD"));

export const buildWhatsappLink = (text: string) => `${whatsappUrl}?text=${encode(text)}`;

/** Email needs CRLF line breaks (RFC 6068). */
const encodeBody = (body: string) => encode(body.replace(/\r?\n/g, "\r\n"));

export const buildMailtoLink = (subject: string, body: string) =>
  `${mailtoUrl}?subject=${encode(subject)}&body=${encodeBody(body)}`;

/** Opens a new message in Gmail with everything filled in. */
export const buildGmailLink = (subject: string, body: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encode(contactInfo.email)}&su=${encode(subject)}&body=${encodeBody(body)}`;
