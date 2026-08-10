import { useState } from "react";
import { LottieAnimation } from "../../components/LottieAnimation";
import { CommonAssets, SPAssets } from "../../constants/assets";
import { useScrollBlur } from "../../hooks/useScrollBlur";

const scrollToSection = (id: string) => {
	document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

const MEDIA_BLUR = { threshold: 100, range: 200, maxBlur: 10 } as const;
const LOGO_BLUR = {
	threshold: 1,
	range: 200,
	maxBlur: 20,
	fadeOut: true,
} as const;

type NavItemProps = {
	label: string;
	italic?: boolean;
	disabled?: boolean;
	onClick?: () => void;
};

const NavItem = ({
	label,
	italic = false,
	disabled = false,
	onClick,
}: NavItemProps) => {
	const base = `w-fit whitespace-nowrap text-center font-ivyora text-[max(calc(7vw_-_12px),12px)] leading-[20.7px] tracking-[0.54px] pc:text-[min(1.3vw,18px)] ${italic ? "italic" : ""}`;

	if (disabled) {
		return <span className={`${base} text-white/50`}>{label}</span>;
	}

	return (
		<button
			type="button"
			onClick={onClick}
			className={`${base} cursor-pointer text-white transition-colors hover:text-brand`}
		>
			{label}
		</button>
	);
};

type Props = {
	onOpenYoutube?: () => void;
};

export const Hero = ({ onOpenYoutube }: Props) => {
	const [introDone, setIntroDone] = useState(false);
	const videoRef = useScrollBlur<HTMLVideoElement>(MEDIA_BLUR);
	const kuRef = useScrollBlur<HTMLDivElement>(MEDIA_BLUR);
	const daRef = useScrollBlur<HTMLDivElement>(MEDIA_BLUR);
	const ku2Ref = useScrollBlur<HTMLDivElement>(MEDIA_BLUR);
	const creativeRef = useScrollBlur<HTMLImageElement>(MEDIA_BLUR);
	const logoPcRef = useScrollBlur<HTMLImageElement>(LOGO_BLUR);
	const logoSpRef = useScrollBlur<HTMLImageElement>(LOGO_BLUR);

	return (
		<section id="hero" className="h-[813px] pc:h-[631px]">
			<div className="fixed top-0 z-[1] mt-[60px] flex h-screen w-screen items-center justify-center pc:mt-[20vh]">
				<div className="relative mx-auto w-full pc:h-full">
					<img
						ref={logoSpRef}
						src={CommonAssets.logoTop}
						alt="KUDAKU"
						className="absolute left-[88%] top-[30px] z-[1] w-[11vw] -translate-x-1/2 -translate-y-1/2 transition-[filter,opacity] duration-500 pc:hidden"
					/>
					<div className="relative mx-auto h-0 w-[54vw] pb-[60vw] pc:w-[34vw] pc:pb-[34.5vw]">
						<video
							ref={videoRef}
							autoPlay
							loop
							muted
							playsInline
							onAnimationEnd={() => setIntroDone(true)}
							className={`absolute left-1/2 top-1/2 h-[105%] w-[134%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover transition-[filter] duration-300 ${introDone ? "" : "animate-hero-reveal-in"}`}
						>
							<source src={CommonAssets.trimVideo} type="video/mp4" />
						</video>
						<img
							ref={logoPcRef}
							src={CommonAssets.logoTop}
							alt="KUDAKU"
							className="absolute left-[52%] top-1/2 hidden w-[4.5vw] max-w-16 -translate-x-1/2 -translate-y-1/2 transition-[filter,opacity] duration-500 pc:block"
						/>
					</div>
					<div
						ref={kuRef}
						className="absolute left-0 top-[-75%] aspect-[517/379] w-[86vw] transition-[filter] duration-300 pc:top-[-3%] pc:w-[36vw]"
					>
						<LottieAnimation
							animationData={CommonAssets.kuJson}
							autoplay
							className="h-full w-full"
						/>
					</div>
					<div
						ref={daRef}
						className="absolute left-0 top-[calc(58vw_+_14px)] aspect-[287/224] w-[39vw] transition-[filter] duration-300 pc:top-[calc(18vw_+_13px)] pc:w-[20vw]"
					>
						<LottieAnimation
							animationData={CommonAssets.daJson}
							autoplay
							className="h-full w-full"
						/>
					</div>
					<div
						ref={ku2Ref}
						className="absolute right-0 top-[calc(53vw_+_17px)] aspect-[449/360] w-[63vw] transition-[filter] duration-300 pc:top-[calc(16vw_+_22px)] pc:w-[31.2vw]"
					>
						<LottieAnimation
							animationData={CommonAssets.ku2Json}
							autoplay
							className="h-full w-full"
						/>
					</div>
					<img
						ref={creativeRef}
						src={CommonAssets.creativeArea}
						alt="Creative area"
						className="absolute left-[14%] top-[calc(35vh_-_200px)] aspect-[116/56] w-[17vw] transition-[filter] duration-300 pc:left-auto pc:right-[20%] pc:top-[5vw] pc:w-[8vw]"
					/>
					<button
						type="button"
						onClick={onOpenYoutube}
						className="absolute bottom-[3%] left-[9%] h-[43px] w-[122px] pc:hidden"
					>
						<img src={SPAssets.playConceptSp} alt="Play concept" />
					</button>
				</div>
			</div>
			<nav className="fixed right-0 top-[5vw] z-20 flex w-[30vw] flex-col items-end gap-3 px-[7px] pc:top-[56px] pc:w-[16vw] pc:max-w-[112px] pc:gap-[18px]">
				<NavItem
					label="Statement"
					onClick={() => scrollToSection("statement")}
				/>
				<NavItem
					label="Where We Are"
					onClick={() => scrollToSection("where-we-are")}
				/>
				<NavItem label="Our Projects" disabled />
				<NavItem
					label="Let's Talk"
					onClick={() => scrollToSection("lets-talk")}
				/>
				<NavItem label="Play Concept" italic onClick={onOpenYoutube} />
			</nav>
		</section>
	);
};
