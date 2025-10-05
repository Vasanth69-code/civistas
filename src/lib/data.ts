export type Issue = {
  id: string;
  title: string;
  type: 'Pothole' | 'Garbage' | 'Streetlight' | 'Traffic' | 'Water';
  status: 'Reported' | 'In Progress' | 'Resolved';
  location: string;
  reportedAt: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  reporter: string;
  imageUrl?: string;
  imageHint?: string;
};

export const mockIssues: Issue[] = [
  {
    id: 'ISS-001',
    title: 'Large Pothole on Main St',
    type: 'Pothole',
    status: 'Resolved',
    location: '123 Main St, Downtown',
    reportedAt: '2024-07-15T09:30:00Z',
    severity: 'High',
    reporter: 'Jane Doe',
    imageUrl: 'https://picsum.photos/seed/101/600/400',
    imageHint: 'pothole road'
  },
  {
    id: 'ISS-002',
    title: 'Overflowing Bin near Park',
    type: 'Garbage',
    status: 'In Progress',
    location: '456 Oak Ave, Central Park',
    reportedAt: '2024-07-20T14:00:00Z',
    severity: 'Medium',
    reporter: 'John Smith',
    imageUrl: 'https://picsum.photos/seed/102/600/400',
    imageHint: 'garbage street'
  },
  {
    id: 'ISS-003',
    title: 'Streetlight Outage',
    type: 'Streetlight',
    status: 'Reported',
    location: '789 Pine Ln, Suburbia',
    reportedAt: '2024-07-22T21:00:00Z',
    severity: 'Medium',
    reporter: 'Alice Johnson',
    imageUrl: 'https://picsum.photos/seed/103/600/400',
    imageHint: 'broken streetlight'
  },
  {
    id: 'ISS-004',
    title: 'Broken Traffic Signal',
    type: 'Traffic',
    status: 'Reported',
    location: 'Corner of 1st and Elm',
    reportedAt: '2024-07-23T08:15:00Z',
    severity: 'Critical',
    reporter: 'Bob Brown',
    imageUrl: 'https://picsum.photos/seed/104/600/400',
    imageHint: 'traffic light'
  },
  {
    id: 'ISS-005',
    title: 'Leaking Fire Hydrant',
    type: 'Water',
    status: 'In Progress',
    location: '234 Maple Dr, Northside',
    reportedAt: '2024-07-21T11:45:00Z',
    severity: 'High',
    reporter: 'Charlie Davis',
    imageUrl: 'https://picsum.photos/seed/105/600/400',
    imageHint: 'water leak'
  },
];

export const userReports = mockIssues.slice(0, 2);
