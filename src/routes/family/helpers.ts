const cardWidth = 350;
const cardHeight = 200;

import { family, type Person } from '#lib/data/family.ts';

export const draw = (canvas: HTMLCanvasElement) => {
	const ctx = canvas.getContext('2d');
	if (!ctx) return; // ctx.isContextLost ?

	family.forEach((person) => {
		const x = (canvas.width * person.xInit) / 100;
		const y = (canvas.height * person.yInit) / 100;

		drawPerson(person, ctx, {x, y});
	});
};

const drawPerson = (person: Person, ctx: CanvasRenderingContext2D, initCoordinate: { x: number, y: number }) => {
  ctx.save();

  const {x, y} = initCoordinate;
  ctx.translate(x, y);
	ctx.fillStyle = 'white';
	ctx.fillRect(0, 0, cardWidth, cardHeight);

	ctx.strokeStyle = person.sex === 'male' ? 'blue' : 'red';
	ctx.strokeRect(0, 0, cardWidth, cardHeight);

	ctx.fillStyle = 'black';
  ctx.font = '16px, Roboto';
  ctx.textBaseline = 'top';
	ctx.fillText(person.name ?? 'Кто-то', 50, 10);

  ctx.restore();
};
