import type {IconName} from '../kit';
import {glass, Headline, Icon, Kicker, Part, Pill, Rise, Scene, Typewriter} from '../kit';
import {Call, ShotLayout} from '../kit/ShotLayout';
import {C} from '../theme';

// Percent boxes on jobs.jpg: the request and the filters Ouzel read, the counts, the senders to tick.
const BOXES = [
	{t: 40, x: 24, y: 32, w: 71, h: 15.6},
	{t: 100, x: 24, y: 56.2, w: 71.2, h: 12},
	{t: 150, x: 24.2, y: 70.6, w: 71, h: 29.4},
] as const;

// Same examples as the landing page's "Hand Ouzel a job" section.
const EXAMPLES: ReadonlyArray<{ask: string; does: string; tags: string[]}> = [
	{ask: 'Unsubscribe me from newsletters I never open', does: 'One click where the list allows it; the rest are left for you.', tags: ['Unsubscribe', 'Archive']},
	{ask: 'Save every invoice from this year to a folder', does: 'Into Downloads, with a summary sheet.', tags: ['Save attachments']},
	{ask: 'Archive promotions older than a month, every month', does: 'Runs again each month. Priority and People are never touched.', tags: ['Archive', 'Monthly']},
	{ask: 'Label everything from my accountant as Taxes', does: 'Every email from that sender, with Undo for 30 days.', tags: ['Label']},
	{ask: 'Move forum digests into Updates', does: 'Out of your inbox, into the Updates stack.', tags: ['Move to a stack']},
	{ask: 'Draft a thank-you to everyone who sent birthday wishes', does: 'A draft for each one, kept for you to check.', tags: ['Draft replies']},
];

const PROMISES: ReadonlyArray<[IconName, string]> = [
	['shieldCheck', 'Never deletes'],
	['refresh', 'Undo for 30 days'],
	['calendar', 'Repeats monthly if you ask'],
	['lock', 'The AI sees your words, never your mail'],
];

const Plan: React.FC = () => (
	<ShotLayout
		kicker="Hand Ouzel a job · ⌘K"
		headline={
			<>
				Say what you
				<br />
				want done.
			</>
		}
		shot="shots/jobs.jpg"
		boxes={BOXES}
		end={200}
		focusY={60}
	>
		<Rise delay={24}>
			<div style={{...glass('rgba(169,150,255,.7)'), padding: '22px 28px', display: 'flex', gap: 18, alignItems: 'flex-start'}}>
				<Icon name="sparkle" size={34} color={C.violetSoft} style={{marginTop: 4}} />
				<div style={{fontSize: 30, lineHeight: 1.3, color: C.white, minHeight: 117}}>
					<Typewriter text="Unsubscribe from newsletters I haven’t opened since August, and archive them" delay={30} cps={42} />
				</div>
			</div>
		</Rise>
		<Call icon="search" text="Ouzel reads the filters and counts the mail itself" delay={100} />
		<Call icon="check" text="You tick the senders, then press Run" delay={150} />
	</ShotLayout>
);

const Examples: React.FC = () => (
	<>
		<div style={{position: 'absolute', left: 96, top: 100}}>
			<Rise delay={206}>
				<Kicker>Hand Ouzel a job</Kicker>
			</Rise>
			<Rise delay={212} style={{marginTop: 14}}>
				<Headline size={84}>Any job, in plain words.</Headline>
			</Rise>
		</div>
		<div style={{position: 'absolute', left: 96, top: 300, width: 1728, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24}}>
			{EXAMPLES.map((e, i) => (
				<Rise key={e.ask} delay={224 + i * 10} y={40} scaleFrom={0.95}>
					<div style={{...glass(), height: 250, padding: '26px 30px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 14}}>
						<div style={{fontSize: 32, fontWeight: 700, color: C.white, lineHeight: 1.2}}>“{e.ask}”</div>
						<div style={{fontSize: 24, color: C.body, lineHeight: 1.3}}>{e.does}</div>
						<div style={{marginTop: 'auto', display: 'flex', gap: 10}}>
							{e.tags.map((t) => (
								<Pill key={t} tone="violet" size={20}>
									{t}
								</Pill>
							))}
						</div>
					</div>
				</Rise>
			))}
		</div>
		<div style={{position: 'absolute', left: 96, top: 860, width: 1728, display: 'flex', gap: 16, flexWrap: 'wrap'}}>
			{PROMISES.map(([icon, text], i) => (
				<Rise key={text} delay={300 + i * 10} y={14} blur={6}>
					<Pill tone="green" size={26} style={{background: '#0F1A14'}}>
						<Icon name={icon} size={26} color={C.greenSoft} /> {text}
					</Pill>
				</Rise>
			))}
		</div>
	</>
);

export const Jobs: React.FC = () => (
	<Scene chapter={['14', 'Hand Ouzel a job']} glowAt="65% 55%">
		<Part a={0} b={200}>
			<Plan />
		</Part>
		<Part a={204} b={420}>
			<Examples />
		</Part>
	</Scene>
);
