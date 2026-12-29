import * as React from "react";
import { moment } from "obsidian";
import { WidgetType } from "src/types/Widgets";

const Clock = ({ settings }: ClockProps) => {
	const [now, setNow] = React.useState(() => moment());

	React.useEffect(() => {
		const interval = setInterval(() => setNow(moment()), 1000);
		return () => clearInterval(interval);
	}, []);

	// Markdown settings retain quotes, unlike values from the widget picker.
	const twelveHour = /^(["']?)12hr\1$/.test(settings.format);
	const hideSeconds = /^(["']?)true\1$/.test(settings.hideSeconds ?? "");
	const hours = twelveHour ? "hh" : "HH";
	const time = now.format(hours + (hideSeconds ? ":mm" : ":mm:ss"));
	const date = now.format("dddd, MMMM DD, YYYY");

	return (
		<div className="Clock_Face">
			<div className="Clock_Divider" />
			<div className="Clock__time-container">
				<div className="Clock__time">{time}</div>
				{twelveHour && (
					<div className="Clock__am-pm">{now.format("A")}</div>
				)}
			</div>

			<div className="Clock_Date">{date}</div>
			<div className="Clock_Divider" />
		</div>
	);
};

export default Clock;

export interface ClockSettings {
	type: WidgetType;
	format: "12hr" | "24hr";
	hideSeconds: string | null;
}

interface ClockProps {
	settings: ClockSettings;
}

Clock.defaultProps = {
	settings: {
		type: "clock",
		format: "24hr",
		hideSeconds: null,
	},
};
