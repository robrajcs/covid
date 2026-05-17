export interface Infection {
  date: Date;
  tested: number;
  infected: number;
  hospitalized: number;
}

export const infections: Infection[] = [
  {
    date: new Date('2020-03-01'),
    tested: 135,
    infected: 5,
    hospitalized: 1111,
  },
  {
    date: new Date('2020-03-02'),
    tested: 4200,
    infected: 160,
    hospitalized: 1222,
  },
  {
    date: new Date('2020-03-03'),
    tested: 5000,
    infected: 222,
    hospitalized: 2333,
  },
  {
    date: new Date('2020-03-04'),
    tested: 13500,
    infected: 422,
    hospitalized: 2456,
  },
  {
    date: new Date('2020-03-05'),
    tested: 220,
    infected: 8,
    hospitalized: 3000,
  },
  {
    date: new Date('2020-03-06'),
    tested: 735,
    infected: 33,
    hospitalized: 4244,
  },
  {
    date: new Date('2020-03-07'),
    tested: 35030,
    infected: 500,
    hospitalized: 5112,
  },
  {
    date: new Date('2020-03-08'),
    tested: 4500,
    infected: 68,
    hospitalized: 6035,
  },
];
