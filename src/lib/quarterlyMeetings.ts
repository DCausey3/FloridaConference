export type QuarterlyMeeting = {
    id: number;
    title: string;
    date: string;      // "October 31, 2026" or "December 2026"
    time: string;
    location: string;
    description: string;
};

export const ZOOM_MEETING_ID = '744 813 9338';
export const ZOOM_LINK = `https://us05web.zoom.us/j/${ZOOM_MEETING_ID.replace(/\s/g, '')}`;

// Single source of truth: edit meetings here and both pages update.
export const quarterlyMeetings: QuarterlyMeeting[] = [
    {
        id: 102,
        title: '3rd Quarter Business Meeting',
        date: 'October 31, 2026',
        time: 'TBD',
        location: 'Zoom — Virtual',
        description:
            'Quarterly business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
    },
    {
        id: 105,
        title: 'Conference Lay Meeting',
        date: 'January 31, 2027',
        time: '10:00 AM',
        location: 'Zoom — Virtual',
        description:
            'Conference Lay Meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
    },
    // {
    //     id: 104,
    //     title: '4th Quarter Business Meeting',
    //     date: 'December 2026',
    //     time: 'TBD',
    //     location: 'Zoom — Virtual',
    //     description:
    //         'Fourth quarter business meeting for all Florida Conference Lay Organization members. Join via Zoom using the meeting ID.',
    // },
];

// Treats a meeting as upcoming through the end of its day/month.
export function parseEventEndDate(dateStr: string): Date {
    const withDay = dateStr.match(/^([A-Za-z]+)\s+(\d{1,2}),\s+(\d{4})$/);
    if (withDay) {
        const [, month, day, year] = withDay;
        return new Date(`${month} ${day}, ${year} 23:59:59`);
    }
    const monthYear = dateStr.match(/^([A-Za-z]+)\s+(\d{4})$/);
    if (monthYear) {
        const [, month, year] = monthYear;
        const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
        return new Date(Number(year), monthIndex + 1, 0, 23, 59, 59);
    }
    return new Date(8640000000000000); // unparseable (e.g. "TBD") = upcoming
}

export function getUpcomingMeetings(now = new Date()) {
    return quarterlyMeetings.filter((m) => parseEventEndDate(m.date) >= now);
}