// Personal details. Anything still in [BRACKETS] is a placeholder:
// in production it is hidden, in `npm run dev` it is highlighted so it is easy to spot.
export const site = {
  firstName: 'Shepherd',
  surname: 'Mlalazi',
  role: 'Salesforce Developer',
  location: 'Johannesburg, South Africa',
  email: 'shepherdmlalazi3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/shepherd-mlalazi-81a3462a9',
  github: 'https://github.com/djshift2k19',
  trailhead: 'https://www.salesforce.com/trailblazer/shepherdmlalazi',
  url: 'https://djshift2k19.github.io',
};

export const isSet = (v: string | undefined): v is string => !!v && !/^\[.*\]$/.test(v.trim());

export const fullName = () => (isSet(site.surname) ? `${site.firstName} ${site.surname}` : site.firstName);
