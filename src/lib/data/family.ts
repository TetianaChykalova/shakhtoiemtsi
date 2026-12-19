export type Person = {
	id: string;
	name?: string;
	byname?: string;
	sex: 'male' | 'female';
	birthDate: string;
	deathDate?: string;
  xInit: number;
  yInit: number;
};

export const family: Person[] = [
	{
		id: '1',
		name: 'Папа',
		sex: 'male',
		birthDate: '19ХХ',
    xInit: 10,
    yInit: 10,
	},
  {
    id: '1',
    name: 'Мама',
    sex: 'female',
    birthDate: '19XX',
    xInit: 50,
    yInit: 10,
  }
];
