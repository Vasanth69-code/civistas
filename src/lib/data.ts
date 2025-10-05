import type { Issue, IssueReport, UserProfile, Badge as BadgeType } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImageUrl = (id: string) => {
  const image = PlaceHolderImages.find(img => img.id === id);
  return image ? image.imageUrl : 'https://placehold.co/600x400/EEE/31343C';
}

const getImageHint = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageHint : '';
}

export const mockDepartments = [
    { id: 'public-works', name: 'Public Works' },
    { id: 'sanitation', name: 'Sanitation' },
    { id: 'transportation', name: 'Transportation' },
    { id: 'parks-recreation', name: 'Parks & Recreation' },
    { id: 'water-department', name: 'Water Department' },
    { id: 'code-enforcement', name: 'Code Enforcement' },
    { id: 'animal-control', name: 'Animal Control' },
    { id: 'general-services', name: 'General Services' },
    { id: 'police-department', name: 'Police Department' },
    { id: 'fire-department', name: 'Fire Department' },
  ];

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
    imageUrl: getImageUrl('pothole'),
    imageHint: getImageHint('pothole')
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
    imageUrl: getImageUrl('garbage'),
    imageHint: getImageHint('garbage')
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
    imageUrl: getImageUrl('streetlight'),
    imageHint: getImageHint('streetlight')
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
    imageUrl: getImageUrl('traffic'),
    imageHint: getImageHint('traffic')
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
    imageUrl: getImageUrl('water'),
    imageHint: getImageHint('water')
  },
];

export const userReports = mockIssues.slice(0, 2);

export let issueReports: IssueReport[] = [
    {
      id: 'ISS-001',
      title: 'Large Pothole on Main St',
      type: 'Pothole',
      status: 'Resolved',
      location: '123 Main St, Downtown',
      latitude: 34.052235,
      longitude: -118.243683,
      reportedAt: '2024-07-15T09:30:00Z',
      severity: 'High',
      reporter: 'Jane Doe',
      imageUrl: getImageUrl('pothole'),
      imageHint: getImageHint('pothole'),
      description: 'A very large and deep pothole is causing issues for traffic. It has been there for over a week.',
      upvotes: 23,
      comments: [
        { id: 'c1', author: 'Mark', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100', avatarHint: 'person portrait', text: 'I hit this yesterday, almost blew my tire!', createdAt: '2024-07-16T10:00:00Z' },
        { id: 'c2', author: 'Sarah', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100', avatarHint: 'person portrait', text: 'Thanks for reporting, Jane!', createdAt: '2024-07-16T11:30:00Z' },
      ],
      category: 'Pothole',
      department: 'Public Works',
    },
    {
      id: 'ISS-002',
      title: 'Overflowing Bin near Park',
      type: 'Garbage',
      status: 'In Progress',
      location: '456 Oak Ave, Central Park',
      latitude: 34.062235,
      longitude: -118.253683,
      reportedAt: '2024-07-20T14:00:00Z',
      severity: 'Medium',
      reporter: 'John Smith',
      imageUrl: getImageUrl('garbage'),
      imageHint: getImageHint('garbage'),
      description: 'The public garbage can at the park entrance has been overflowing for days. It is attracting pests.',
      upvotes: 15,
      comments: [],
      category: 'Garbage',
      department: 'Sanitation',
    },
    {
      id: 'ISS-003',
      title: 'Streetlight Outage on Pine',
      type: 'Streetlight',
      status: 'Reported',
      location: '789 Pine Ln, Suburbia',
      latitude: 34.072235,
      longitude: -118.263683,
      reportedAt: '2024-07-22T21:00:00Z',
      severity: 'Medium',
      reporter: 'Alice Johnson',
      imageUrl: getImageUrl('streetlight'),
      imageHint: getImageHint('streetlight'),
      description: 'The streetlight at the end of Pine Lane is completely out, making the area very dark and unsafe at night.',
      upvotes: 8,
      comments: [
        { id: 'c3', author: 'David', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100', avatarHint: 'person portrait', text: 'It\'s been out for 3 days now.', createdAt: '2024-07-23T09:00:00Z' },
      ],
      category: 'Streetlight',
      department: 'Public Works',
    },
    {
        id: 'ISS-004',
        title: 'Broken Traffic Signal',
        type: 'Traffic',
        status: 'Reported',
        location: 'Corner of 1st and Elm',
        latitude: 34.042235,
        longitude: -118.233683,
        reportedAt: '2024-07-23T08:15:00Z',
        severity: 'Critical',
        reporter: 'Bob Brown',
        imageUrl: getImageUrl('traffic'),
        imageHint: getImageHint('traffic'),
        description: 'The traffic light is stuck on red for northbound traffic, causing major delays.',
        upvotes: 42,
        comments: [],
        category: 'Traffic',
        department: 'Transportation',
    },
    {
        id: 'ISS-005',
        title: 'Leaking Fire Hydrant',
        type: 'Water',
        status: 'In Progress',
        location: '234 Maple Dr, Northside',
        latitude: 34.082235,
        longitude: -118.273683,
        reportedAt: '2024-07-21T11:45:00Z',
        severity: 'High',
        reporter: 'Charlie Davis',
        imageUrl: getImageUrl('water'),
        imageHint: getImageHint('water'),
        description: 'A fire hydrant is continuously leaking a large amount of water onto the street.',
        upvotes: 11,
        comments: [],
        category: 'Water',
        department: 'Water Department',
    },
  ];

  export const addIssueReport = (report: IssueReport) => {
    issueReports.unshift(report);
  };


  export const mockUserProfile: UserProfile = {
    id: 'user-001',
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    avatarUrl: getImageUrl('user-avatar-1'),
    avatarHint: getImageHint('user-avatar-1'),
    points: 275,
    level: 2,
    reportsCount: 5,
    badges: ['badge-01', 'badge-03'],
  };
  
  export const mockBadges: BadgeType[] = [
    { id: 'badge-01', name: 'First Report', description: 'Submitted your first issue report.', icon: 'Award' },
    { id: 'badge-02', name: 'Community Helper', description: 'Submitted 5 issue reports.', icon: 'Star' },
    { id: 'badge-03', name: 'Hot Streak', description: 'Reported 3 issues in one week.', icon: 'Flame' },
    { id: 'badge-04', name: 'Eagle Eye', description: 'Reported a critical issue.', icon: 'Award' },
    { id: 'badge-05', name: 'Pothole Patrol', description: 'Reported 5 pothole issues.', icon: 'Star' },
    { id: 'badge-06', name: 'Clean-up Crew', description: 'Reported 5 garbage issues.', icon: 'Flame' },
  ];
