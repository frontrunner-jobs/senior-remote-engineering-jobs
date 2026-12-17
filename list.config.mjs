// What this list asks the Frontrunner Jobs API for, and how it shows it. update.mjs reads this.
// The API's vocabulary: https://jobsfrontrunner.com/api/v1
export default {
  name: 'senior-remote-engineering-jobs',
  // utm_campaign on every link, so sign-ups from this list are counted as this list.
  campaign: 'senior-remote-engineering-jobs',
  // Remote roles at senior level and above (lead covers staff, principal and executive),
  // posted in the last 14 days, newest first. The API has no job-family filter, so the
  // engineering roles are picked from these by title below.
  searches: [
    { remote: '1', level: 'senior,lead', since: '14', sort: 'new' },
  ],
  maxPages: 20,
  maxRows: 300,
  /** An engineering role an individual engineer does: managers, sales and recruiting roles
   *  that mention engineering are left out. */
  keep: (j) => /\b(engineer|engineering|developer|architect|sre|devops)\b/i.test(j.title)
    && !/\b(manager|director|head of|vp|vice president|sales|account|recruit\w*|talent|designer|marketing)\b/i.test(j.title),
  columns: ['company', 'title', 'level', 'place', 'salary', 'posted', 'link'],
  empty: 'No open roles right now. The list updates every 6 hours.',
};
