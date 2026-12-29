export const countdownUnits = [
	{ name: "years", seconds: 31536000 },
	{ name: "days", seconds: 86400 },
	{ name: "hours", seconds: 3600 },
	{ name: "minutes", seconds: 60 },
	{ name: "seconds", seconds: 1 },
] as const;

export function getCountdownParts(
	remainingSeconds: number,
	show?: string,
	unit?: string
) {
	const total = countdownUnits.find(({ name }) => name === unit);
	if (total) {
		return [
			{
				name: total.name,
				value: Math.floor(remainingSeconds / total.seconds),
			},
		];
	}

	const visible = show?.split(",").map((item) => item.trim());
	const parts = [];
	for (const { name, seconds } of countdownUnits) {
		if (!show || visible?.includes(name)) {
			parts.push({ name, value: Math.floor(remainingSeconds / seconds) });
		}
		// Hidden units still count toward the breakdown when using "show".
		remainingSeconds %= seconds;
	}
	return parts;
}
