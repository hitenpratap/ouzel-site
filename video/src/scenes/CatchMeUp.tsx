import {Scene} from '../kit';
import {Call, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on read.jpg, moved to at frame t.
const BOXES = [
	{t: 44, x: 55.6, y: 58.8, w: 42.2, h: 19.2},
	{t: 108, x: 55.6, y: 79.4, w: 42.2, h: 6.6},
	{t: 168, x: 70.9, y: 59.8, w: 13.9, h: 4.6},
	{t: 214, x: 55.6, y: 87.2, w: 42.2, h: 11.8},
] as const;

export const CatchMeUp: React.FC = () => (
	<Scene chapter={['06', 'Catch me up']} glowAt="72% 60%">
		<ShotLayout
			kicker="Reading"
			headline={
				<>
					Catch me up
					<br />
					on any thread.
				</>
			}
			shot="shots/read.jpg"
			boxes={BOXES}
			focusY={70}
		>
			<Call icon="sparkle" text="Roost’s read sums up the whole thread" delay={44} />
			<Call icon="calendar" text="Dates and deadlines pulled out" delay={108} />
			<Call icon="search" text="Find related emails in one click" delay={168} />
			<Call icon="pen" text="Shorter, warmer or more formal in one tap" delay={214} />
		</ShotLayout>
	</Scene>
);
