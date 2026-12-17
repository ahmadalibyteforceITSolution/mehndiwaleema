export const WEDDING_DATA = {
  bismillah: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  bismillahTranslation: 'In the Name of Allah, the Most Gracious, the Most Merciful',
  hosts: 'Mr. & Mrs. Akhtar Bhutta (Late)',
  inviteLine: 'are delighted to invite you to the Wedding Ceremony of their beloved son',
  groom: {
    name: 'M. Bilal',
    parents: 'S/o Mr. & Mrs. Akhtar Bhutta (Late)',
  },
  bride: {
    name: 'Sana Nazeer',
    parents: 'D/o Mr. & Mrs. Nazeer Hussain',
  },
  dateRange: '01 & 03 January 2027',
  city: 'Lahore, Pakistan',
  countdownTarget: '2027-01-01T18:30:00+05:00',
  customMusicUrl: '/wedding-music.mp3?v=4',
  invitationVideoUrl: '/wedding-invitation.mp4',
  contacts: [
    { name: 'Arshad Ali', phones: ['03014370342'] },
    { name: 'Ahsan Javaid', phones: ['03036663223'] },
    { name: 'Mohsin Bhutta', phones: ['03201010167'] },
    { name: 'M. AbuBakar', phones: ['03206235743'] },
  ],
  events: [
    {
      id: 'mehndi',
      key: 'mehndi',
      badge: '01 · Evening of Henna & Joy',
      title: 'Rasm-e-Hina',
      subtitle: 'Mehndi Ceremony',
      day: 'Friday',
      date: '1 January 2027',
      isoStart: '20270101T183000',
      isoEnd: '20270101T220000',
      accent: 'mehndi',
      schedule: [{ label: 'Timings', time: '6:30 PM – 10:00 PM' }],
      venueName: 'Oralia Event Complex',
      venueAddress: 'Raiwind Road, near BNU Adda Plot, Lahore',
      mapsQuery: 'Oralia Event Complex Raiwind Road near BNU Adda Plot Lahore',
    },
    {
      id: 'walima',
      key: 'walima',
      badge: '02 · Reception & Blessings',
      title: 'Walima Ceremony',
      subtitle: 'Wedding Reception',
      day: 'Sunday',
      date: '3 January 2027',
      isoStart: '20270103T190000',
      isoEnd: '20270103T220000',
      accent: 'walima',
      schedule: [
        { label: 'Timings', time: '7:00 PM – 10:00 PM' },
        { label: 'Dinner', time: '8:30 PM' },
      ],
      venueName: '7 Star Event Complex',
      venueAddress: 'Near Adda Plot, Lahore',
      mapsQuery: '7 Star Event Complex near Adda Plot Lahore',
    },
  ],
};

export function getVisibleEvents(allEvents = WEDDING_DATA.events) {
  return allEvents;
}

export function downloadCalendarFile(event) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bilal & Sana Wedding//Mehraab Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Karachi:${event.isoStart}`,
    `DTEND;TZID=Asia/Karachi:${event.isoEnd}`,
    `SUMMARY:${event.title} — M. Bilal & Sana Nazeer`,
    `DESCRIPTION:${WEDDING_DATA.hosts} invite you to the ${event.title} of M. Bilal & Sana Nazeer.`,
    `LOCATION:${event.venueName}, ${event.venueAddress}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bilal-sana-${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
