export const FEELINGS = {
  uncomfortable: 'Uncomfortable',
  anxious: 'Anxious',
  unsafe: 'Unsafe',
  other: 'Other'
};

export const HELP_TYPES = {
  nearby: 'Someone Nearby',
  staff: 'Staff Support',
  immediate: 'Immediate Help',
  listening: 'Just Listening'
};

export const REQUEST_STATUS = {
  pending: 'Pending',
  assigned: 'Assigned',
  inProgress: 'In Progress',
  resolved: 'Resolved',
  cancelled: 'Cancelled'
};

export const EMOTION_STATES = {
  better: 'Better',
  same: 'Same',
  worse: 'Worse',
  okay: 'Okay'
};

export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
