// Personal details. Anything still in [BRACKETS] is a placeholder:
// in production it is hidden, in `npm run dev` it is highlighted so it is easy to spot.
export const site = {
  firstName: 'Shepherd',
  surname: '[SURNAME]',
  role: 'Salesforce Developer',
  location: 'Johannesburg, South Africa',
  email: '[EMAIL]',
  linkedin: '[LINKEDIN_URL]',
  github: 'https://github.com/djshift2k19',
  trailhead: '[TRAILHEAD_URL]',
  url: 'https://djshift2k19.github.io',
};

export const isSet = (v: string | undefined): v is string => !!v && !/^\[.*\]$/.test(v.trim());

export const fullName = () => (isSet(site.surname) ? `${site.firstName} ${site.surname}` : site.firstName);
