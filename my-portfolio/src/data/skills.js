export const skillGroups = [
  {
    title: 'Languages',
    subtitle: 'The syntax I reach for to turn ideas into working programs.',
    items: [
      { name: 'JavaScript', short: 'JS', level: 'Intermediate', value: 75 },
      { name: 'HTML & CSS', short: 'H', level: 'Intermediate', value: 80 },
      { name: 'PHP', short: 'PHP', level: 'Intermediate', value: 65 },
      { name: 'C++', short: 'C', level: 'Learning', value: 55 },
      { name: 'Python', short: 'Py', level: 'Learning', value: 50 },
    ],
  },
  {
    title: 'Frontend',
    subtitle: 'Interfaces that stay responsive and easy to reason about.',
    items: [
      { name: 'React', short: 'R', level: 'Intermediate', value: 75 },
      { name: 'Tailwind CSS', short: 'TW', level: 'Intermediate', value: 78 },
      { name: 'Vite', short: 'V', level: 'Comfortable', value: 70 },
      { name: 'Bootstrap', short: 'B', level: 'Comfortable', value: 65 },
    ],
  },
  {
    title: 'Backend',
    subtitle: 'Structured application logic and API foundations.',
    items: [
      { name: 'Laravel', short: 'LV', level: 'Intermediate', value: 60 },
      { name: 'REST API Development', short: 'API', level: 'Comfortable', value: 65 },
    ],
  },
  {
    title: 'Database',
    subtitle: 'Data modelled for clarity and consistency.',
    items: [
      { name: 'MySQL', short: 'MY', level: 'Comfortable', value: 70 },
      { name: 'PostgreSQL', short: 'PG', level: 'Comfortable', value: 60 },
      { name: 'Relational DB Design', short: 'DB', level: 'Intermediate', value: 70 },
    ],
  },
];

export const additionalTools = [
  'Git',
  'GitHub',
  'VS Code',
  'Docker',
  'npm',
  'Postman',
  'Figma',
  'Chrome DevTools',
];

export const technologiesExplored =
  skillGroups.reduce((total, group) => total + group.items.length, 0) + additionalTools.length;
