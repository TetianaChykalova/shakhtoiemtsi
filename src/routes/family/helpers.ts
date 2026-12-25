import { family, type Person } from '#lib/data/family.ts';

export const draw = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
	family.forEach((person) => {
		const x = (width * person.xInit) / 100;
		const y = (height * person.yInit) / 100;

		drawPerson(person, ctx, { x, y });
	});
};

const cardWidth = 350;
const cardHeight = 200;

const drawPerson = (
	person: Person,
	ctx: CanvasRenderingContext2D,
	initCoordinate: { x: number; y: number }
) => {
	ctx.save();

	ctx.imageSmoothingEnabled = true;
	const { x, y } = initCoordinate;
	const dpr = window.devicePixelRatio || 1;

	ctx.translate(Math.round(x * dpr) / dpr, Math.round(y * dpr) / dpr);

	ctx.fillStyle = 'white';
	ctx.fillRect(0, 0, cardWidth, cardHeight);

	ctx.strokeStyle = person.sex === 'male' ? 'blue' : 'red';
	ctx.strokeRect(0, 0, cardWidth, cardHeight);
	drawAvatar(ctx, person.sex);

	ctx.fillStyle = 'black';
	ctx.font = '16px Roboto';
	ctx.textBaseline = 'top';
	ctx.fillText(person.name ?? 'Кто-то', 50, 10);

	ctx.restore();
};

const radians = (degrees: number) => (Math.PI / 180) * degrees;

const avatarWidth = 30;
const avatarHeight = 40;
const avatarPadding = 10;

const shapePadding = 3;
const radius = avatarHeight / 4;
const centerX = avatarWidth / 2;
const centerY = avatarHeight / 4;

const startAngle = radians(120);

const arcStartX = centerX + radius * Math.cos(startAngle);
const arcStartY = centerY + radius * Math.sin(startAngle);

const drawAvatar = (ctx: CanvasRenderingContext2D, sex: 'male' | 'female') => {
	ctx.save();
	ctx.translate(cardWidth - avatarWidth - avatarPadding, avatarPadding);

	const lineargradient = ctx.createLinearGradient(0, 0, avatarWidth, avatarHeight);
	lineargradient.addColorStop(0, 'white');
	lineargradient.addColorStop(1, sex === 'male' ? 'blue' : 'red');

	ctx.fillStyle = lineargradient;

	ctx.beginPath();
	ctx.moveTo(0, avatarHeight);
	ctx.quadraticCurveTo(shapePadding, avatarHeight / 2 + shapePadding, arcStartX, arcStartY);
	ctx.arc(centerX, centerY, radius, startAngle, radians(60));
	ctx.quadraticCurveTo(
		avatarWidth - shapePadding,
		avatarHeight / 2 + shapePadding,
		avatarWidth,
		avatarHeight
	);

	ctx.fill();

	ctx.restore();
};
