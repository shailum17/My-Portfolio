const education = [
  {
    id: 'grade-10',
    title: '10th Grade',
    institution: 'Chetna Shiksha Mandir Hr. Sec. School',
    period: '2020',
    board: 'MPBSE',
    result: '90.33%',
  },
  {
    id: 'grade-12',
    title: '12th Grade',
    institution: 'Govt. School of Excellence No. 1 Morar',
    period: '2022',
    board: 'MPBSE',
    result: '75.6%',
  },
  {
    id: 'btech',
    title: 'Bachelor of Technology in Computer Science',
    institution: 'Amity University Madhya Pradesh',
    period: '2022 – June 2026',
    status: 'Graduated',
    result: '8.15 CGPA',
  },
] as const;

export type EducationEntry = (typeof education)[number];
export default education;
