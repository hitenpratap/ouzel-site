import {Scene} from '../kit';
import {Call, Note, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on money.jpg: subscriptions, bills and refunds, what Ouzel noticed.
const BOXES = [
	{t: 44, x: 21.9, y: 31.2, w: 24.7, h: 18.8},
	{t: 110, x: 47.5, y: 31.2, w: 50.3, h: 18.8},
	{t: 176, x: 21.9, y: 80.6, w: 75.9, h: 19.4},
] as const;

export const Money: React.FC = () => (
	<Scene chapter={['10', 'Money']} glow="rgba(47,180,99,.22)" glowAt="70% 60%">
		<ShotLayout
			kicker="Money"
			headline={
				<>
					Your money, read
					<br />
					from your receipts.
				</>
			}
			size={80}
			shot="shots/money.jpg"
			boxes={BOXES}
			focusY={55}
		>
			<Call icon="refresh" text="Every subscription, with price rises called out" delay={44} />
			<Call icon="calendar" text="Bills coming up and refunds running late" delay={110} />
			<Call icon="zap" text="Big money in and trials that turned into charges, flagged" delay={176} />
			<Note text="Read on this computer. No AI, no bank sign-in, no network." delay={232} />
		</ShotLayout>
	</Scene>
);
