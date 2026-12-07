import {Scene} from '../kit';
import {Call, ShotLayout} from '../kit/ShotLayout';

// Percent boxes on screener.jpg: a waiting sender, Ouzel's suggestion, the choices, accept all.
const BOXES = [
	{t: 44, x: 21.9, y: 38.8, w: 48.2, h: 44},
	{t: 104, x: 23.6, y: 54.5, w: 45, h: 12.4},
	{t: 164, x: 23.6, y: 68.3, w: 45, h: 12.2},
	{t: 220, x: 71.7, y: 38.7, w: 26, h: 35.6},
] as const;

export const Screener: React.FC = () => (
	<Scene chapter={['13', 'Screener']} glowAt="70% 60%">
		<ShotLayout
			kicker="Screener"
			headline={
				<>
					New senders wait
					<br />
					at the door.
				</>
			}
			size={84}
			shot="shots/screener.jpg"
			boxes={BOXES}
			focusY={55}
		>
			<Call icon="user" text="First-time senders wait here, out of your inbox" delay={44} />
			<Call icon="tag" text="Ouzel suggests where they belong, and says why" delay={104} />
			<Call icon="check" text="Let in, Updates, Promotions or Block, per address or domain" delay={164} />
			<Call icon="layers" text="Accept all suggestions at once" delay={220} />
		</ShotLayout>
	</Scene>
);
