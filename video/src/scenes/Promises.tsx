import {Scene} from '../kit';
import {Call, Note, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on promises.jpg: the overdue list, how Ouzel knows, the drafted update and reminders.
const BOXES = [
	{t: 44, x: 21.8, y: 43.8, w: 34, h: 32.8},
	{t: 110, x: 59.3, y: 51.6, w: 36.5, h: 21.6},
	{t: 176, x: 59.2, y: 75, w: 36.6, h: 24.4},
] as const;

export const Promises: React.FC = () => (
	<Scene chapter={['11', 'Promises']} glowAt="70% 60%">
		<ShotLayout
			kicker="Promises"
			headline={
				<>
					What you said
					<br />
					you’d do.
				</>
			}
			shot="shots/promises.jpg"
			boxes={BOXES}
			focusY={65}
		>
			<Call icon="check" text="Promises found in what you sent, and what you’re owed" delay={44} />
			<Call icon="clock" text="Due dates read from words like “within 3 days”" delay={110} />
			<Call icon="bell" text="A drafted update and a reminder, one tap away" delay={176} />
			<Note text="Found with plain rules on this computer. No AI needed." delay={232} />
		</ShotLayout>
	</Scene>
);
