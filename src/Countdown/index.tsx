import React, { useEffect, useState } from "react";
import { moment } from "obsidian";
import { WidgetType } from "src/types/Widgets";
import { Moment } from "moment";
import { getCountdownParts } from "./units";

const Countdown = ({
	settings: { date, to, completedLabel, show, unit },
}: CountdownProps) => {
	const [remainingSeconds, setRemainingSeconds] = useState(0);
	const [invalidDate, setInvalidDate] = useState<string | null>(null);

	useEffect(() => {
		// Check if date is in the format +[number][s/m/h/d/y]
		const dateRegex = /^(\+)(\d+)([smhdy])$/;
		const dateMatch = date.match(dateRegex);
		let endTime: Moment;

		if (dateMatch) {
			const [, , value, relativeUnit] = dateMatch;

			const currentTime = moment();
			endTime = currentTime.clone();

			switch (relativeUnit) {
				case "s":
					endTime.add(parseInt(value), "seconds");
					break;
				case "m":
					endTime.add(parseInt(value), "minutes");
					break;
				case "h":
					endTime.add(parseInt(value), "hours");
					break;
				case "d":
					endTime.add(parseInt(value), "days");
					break;
				case "y":
					endTime.add(parseInt(value), "years");
					break;
			}
		} else {
			endTime = moment(`${date}`);
		}

		if (!endTime.isValid()) {
			setInvalidDate("Invalid Date");
			return;
		}

		const updateCountdown = () => {
			const currentTime = moment();
			const diffInSeconds = endTime.diff(currentTime, "seconds");

			if (diffInSeconds < 0) {
				setInvalidDate(completedLabel || "Completed! 🎉");
				return;
			}

			setRemainingSeconds(diffInSeconds);
		};

		updateCountdown();
		const clockInterval = setInterval(updateCountdown, 1000);

		return () => {
			clearInterval(clockInterval);
		};
	}, [date]);

	if (invalidDate) {
		return (
			<>
				<div className="Countdown_Container">
					<div className="Countdown_Item">
						<h3>{invalidDate}</h3>
					</div>
				</div>
				<div className="Countdown_To">{to}</div>
			</>
		);
	}

	const parts = getCountdownParts(remainingSeconds, show, unit);

	return (
		<>
			<div className="Countdown_Container">
				{parts.map(({ name, value }) => (
					<div key={name} className="Countdown_Item">
						<h3>{value}</h3>
						<small>{name}</small>
					</div>
				))}
			</div>
			<div className="Countdown_To">{to}</div>
		</>
	);
};

export default Countdown;

export interface CountdownSettings {
	type: WidgetType;
	date: string;
	to: string;
	completedLabel: string;
	show?: string;
	unit?: string;
}

interface CountdownProps {
	settings: CountdownSettings;
}
