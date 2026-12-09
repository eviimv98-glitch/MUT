import { Palette } from '@/constants/theme';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Turns the plain-text CV into a one-column PDF and opens the share sheet. */
export async function shareCVPDF(text: string, title: string) {
  const body = text
    .split('\n')
    .map((line) => {
      const t = line.trim();
      if (!t) return '<div class="gap"></div>';
      if (t === t.toUpperCase() && /[A-ZÀ-Ý]/.test(t)) return `<h2>${escape(t)}</h2>`;
      return `<p>${escape(t)}</p>`;
    })
    .join('');
  const html = `<html><head><meta charset="utf-8"><style>
    body{font-family:-apple-system,Helvetica,Arial,sans-serif;color:${Palette.ink};padding:36px;font-size:12px;line-height:1.45}
    h2{font-size:13px;letter-spacing:.5px;color:${Palette.teal};border-bottom:1px solid ${Palette.sage};padding-bottom:3px;margin:16px 0 6px}
    p{margin:2px 0}.gap{height:6px}
  </style></head><body>${body}</body></html>`;
  const { uri } = await Print.printToFileAsync({ html });
  await Sharing.shareAsync(uri, { mimeType: 'application/pdf', UTI: 'com.adobe.pdf', dialogTitle: title });
}
