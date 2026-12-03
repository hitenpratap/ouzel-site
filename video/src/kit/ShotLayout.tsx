import type {ReactNode} from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {C} from '../theme';
import type {IconName} from './index';
import {AppShot, glass, Headline, Icon, Kicker, Rise, useEnter} from './index';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** A spotlight box in percent of the screenshot, moved to at frame `t`. */
export type Box = {readonly t: number; readonly x: number; readonly y: number; readonly w: number; readonly h: number};

/** One spotlight that glides from box to box, fading out at `end` if given. */
const MovingFocus: React.FC<{readonly boxes: readonly Box[]; readonly end?: number}> = ({boxes, end}) => {
	const frame = useCurrentFrame();
	const show = useEnter(boxes[0].t, 22) * (end ? interpolate(frame, [end - 16, end], [1, 0], clamp) : 1);
	let b: Omit<Box, 't'> = boxes[0];
	for (let k = 1; k < boxes.length; k++) {
		const m = interpolate(frame, [boxes[k].t, boxes[k].t + 26], [0, 1], {...clamp, easing: Easing.bezier(0.5, 0, 0.2, 1)});
		const a = boxes[k - 1];
		const n = boxes[k];
		if (m > 0) b = {x: a.x + (n.x - a.x) * m, y: a.y + (n.y - a.y) * m, w: a.w + (n.w - a.w) * m, h: a.h + (n.h - a.h) * m};
	}
	return (
		<div
			style={{
				position: 'absolute',
				left: `${b.x}%`,
				top: `${b.y}%`,
				width: `${b.w}%`,
				height: `${b.h}%`,
				borderRadius: 14,
				border: `3px solid ${C.violetSoft}`,
				boxShadow: `0 0 0 4000px rgba(6,7,12,${0.6 * show}), 0 0 40px ${C.violetSoft}`,
				opacity: show,
			}}
		/>
	);
};

/** A callout that lights up when the spotlight reaches its part of the screenshot. */
export const Call: React.FC<{readonly icon: IconName; readonly text: string; readonly delay: number}> = ({icon, text, delay}) => {
	const frame = useCurrentFrame();
	const glow = interpolate(frame, [delay, delay + 12, delay + 60], [0, 1, 0.35], clamp);
	return (
		<Rise delay={delay}>
			<div style={{...glass(`rgba(169,150,255,${0.25 + 0.45 * glow})`), padding: '20px 28px', display: 'flex', alignItems: 'center', gap: 22}}>
				<div
					style={{
						width: 64,
						height: 64,
						flexShrink: 0,
						borderRadius: 18,
						background: 'rgba(91,61,245,.18)',
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
					}}
				>
					<Icon name={icon} size={34} color={C.violetSoft} />
				</div>
				<div style={{fontSize: 32, fontWeight: 600, color: C.white, lineHeight: 1.2}}>{text}</div>
			</div>
		</Rise>
	);
};

/** Green "this computer" line under the callouts. */
export const Note: React.FC<{readonly text: string; readonly delay: number}> = ({text, delay}) => (
	<Rise delay={delay} y={24}>
		<div style={{...glass('rgba(47,180,99,.55)'), padding: '20px 26px', display: 'flex', gap: 16, alignItems: 'center'}}>
			<Icon name="laptop" size={40} color={C.greenSoft} />
			<div style={{fontSize: 28, lineHeight: 1.25, color: C.greenPale, fontWeight: 600}}>{text}</div>
		</div>
	</Rise>
);

/**
 * Headline and callouts on the left, a screenshot on the right with a spotlight that follows the callouts.
 * Put <Call>s (and an optional <Note>) in children; use the same frames for `boxes[].t` and the calls' delays.
 */
export const ShotLayout: React.FC<{
	readonly kicker: ReactNode;
	readonly headline: ReactNode;
	readonly size?: number;
	readonly shot: string;
	readonly boxes: readonly Box[];
	readonly end?: number;
	readonly focusX?: number;
	readonly focusY?: number;
	readonly zoomTo?: number;
	readonly yawTo?: number;
	readonly children: ReactNode;
}> = ({kicker, headline, size = 88, shot, boxes, end, focusX = 60, focusY = 50, zoomTo = 1.08, yawTo = 5, children}) => (
	<>
		<div style={{position: 'absolute', left: 96, top: 100, width: 720}}>
			<Rise delay={8}>
				<Kicker>{kicker}</Kicker>
			</Rise>
			<Rise delay={14} style={{marginTop: 16}}>
				<Headline size={size}>{headline}</Headline>
			</Rise>
		</div>
		<div style={{position: 'absolute', left: 96, top: 400, width: 680, display: 'flex', flexDirection: 'column', gap: 20}}>
			{children}
		</div>
		<div style={{position: 'absolute', left: 840, top: 250}}>
			<AppShot
				src={shot}
				width={1050}
				delay={16}
				move={250}
				tiltFrom={22}
				tiltTo={3}
				yawFrom={0}
				yawTo={yawTo}
				zoomFrom={1}
				zoomTo={zoomTo}
				focusX={focusX}
				focusY={focusY}
			>
				<MovingFocus boxes={boxes} end={end} />
			</AppShot>
		</div>
	</>
);
