import {Scene} from '../kit';
import {Call, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on learn.jpg: today's story, its takeaways, "Covered by 3", the interest map.
const BOXES = [
	{t: 44, x: 21.9, y: 47.6, w: 44.9, h: 52.4},
	{t: 104, x: 23.8, y: 68.6, w: 40, h: 19.6},
	{t: 164, x: 24, y: 90.2, w: 33, h: 8.4},
	{t: 220, x: 68.6, y: 50.2, w: 29.1, h: 49.8},
] as const;

export const Learn: React.FC = () => (
	<Scene chapter={['12', 'Learn']} glowAt="70% 60%">
		<ShotLayout
			kicker="Learn"
			headline={
				<>
					Your newsletters,
					<br />
					as stories.
				</>
			}
			size={84}
			shot="shots/learn.jpg"
			boxes={BOXES}
			focusY={70}
		>
			<Call icon="book" text="Five stories a day from the newsletters you get" delay={44} />
			<Call icon="sparkle" text="Takeaways written by a local model" delay={104} />
			<Call icon="layers" text="The same article from three senders, merged into one" delay={164} />
			<Call icon="activity" text="An interest map that learns from what you read" delay={220} />
		</ShotLayout>
	</Scene>
);
