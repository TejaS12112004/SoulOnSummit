import type { CellObject, Row } from 'write-excel-file/browser';
import type { DepartureTravellers } from '@/types/api';
import { formatDate } from '@/utils/formatters/formatDate';

const COLUMNS = [
  { title: 'S.No.', width: 7 },
  { title: 'Name', width: 26 },
  { title: 'Phone Number', width: 18 },
  { title: 'Email', width: 32 },
  { title: 'Age', width: 7 },
  { title: 'Gender', width: 10 },
  { title: 'Emergency Contact Name', width: 26 },
  { title: 'Emergency Contact Phone', width: 24 },
  { title: 'Relationship', width: 15 },
  { title: 'Booking ID', width: 19 },
  { title: 'Booked On', width: 14 },
];

// Always written as text, so phone numbers keep "+91" and leading zeros and
// nothing a customer typed can run as a formula.
const text = (value?: string | null): CellObject => ({ type: String, value: value?.trim() || '-' });

/** Downloads an Excel file listing every traveller on a departure. */
export async function downloadTravellerSheet({ trekTitle, startDate, endDate, travellers }: DepartureTravellers) {
  // Loaded only when needed, so it doesn't slow the site down for visitors
  const { default: writeXlsxFile } = await import('write-excel-file/browser');

  const rows: Row[] = [
    [{ value: `${trekTitle}: ${formatDate(startDate)} to ${formatDate(endDate)}`, fontWeight: 'bold', fontSize: 14 }],
    COLUMNS.map(({ title }) => ({ value: title, fontWeight: 'bold', backgroundColor: '#1F4D3A', textColor: '#FFFFFF' })),
    ...travellers.map((t, i): Row => [
      i + 1,
      text(t.fullName),
      text(t.phone),
      text(t.email),
      t.age ?? null,
      text(t.gender && t.gender.charAt(0) + t.gender.slice(1).toLowerCase()),
      text(t.emergencyContactName),
      text(t.emergencyContactPhone),
      text(t.emergencyContactRelation),
      text(t.bookingReference),
      text(formatDate(t.bookedAt)),
    ]),
  ];

  const name = trekTitle.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '');
  await writeXlsxFile(rows, {
    sheet: 'Travellers',
    columns: COLUMNS.map(({ width }) => ({ width })),
    orientation: 'landscape',
    stickyRowsCount: 2,
  }).toFile(`${name}_${startDate}_travellers.xlsx`);
}
