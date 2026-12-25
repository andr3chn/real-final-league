// What Vercel's own timer calls (see schedules in vercel.json)
import handler from './index.js';
export const config = { maxDuration: 300 };
export default (req, res) => { req.url = '/api?do=tick'; return handler(req, res); };
