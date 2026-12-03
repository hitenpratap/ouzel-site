import {Scene} from '../kit';
import {Call, Note, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on replies.jpg: the Draft ready row, Suggested replies, the tone buttons.
const BOXES = [
	{t: 44, x: 20.2, y: 69.8, w: 32.4, h: 15.6},
	{t: 112, x: 55.6, y: 68, w: 42.2, h: 18.4},
	{t: 180, x: 55.6, y: 94, w: 28.6, h: 5.4},
] as const;

export const Replies: React.FC = () => (
	<Scene chapter={['07', 'Replies ready']} glowAt="72% 60%">
		<ShotLayout
			kicker="Replies ready"
			headline={
				<>
					Replies drafted
					<br />
					before you open.
				</>
			}
			size={84}
			shot="shots/replies.jpg"
			boxes={BOXES}
			focusY={80}
		>
			<Call icon="mail" text="Draft ready on the mail that needs an answer" delay={44} />
			<Call icon="sparkle" text="Suggest replies: a few ways to say it, in your voice" delay={112} />
			<Call icon="pen" text="Shorter, warmer or more formal in one tap" delay={180} />
			<Note text="Drafted on this computer. Nothing sends until you press Send." delay={232} />
		</ShotLayout>
	</Scene>
);
