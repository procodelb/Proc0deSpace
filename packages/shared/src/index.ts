export type RealtimeEvent =
  | 'presence:join'
  | 'presence:leave'
  | 'move:update'
  | 'chat:send'
  | 'call:proximity_join'
  | 'call:proximity_leave'
  | 'screenshare:start'
  | 'screenshare:stop';

export const TRACKING_NOTICE =
  'This workspace tracks your entry/exit times and screen share duration for analytics.';
