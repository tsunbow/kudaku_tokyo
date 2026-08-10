import Lottie from "lottie-react";

type Props = {
	animationData: object;
	loop?: boolean;
	autoplay?: boolean;
	className?: string;
};

export const LottieAnimation = ({
	animationData,
	loop = false,
	autoplay = false,
	className,
}: Props) => (
	<Lottie
		animationData={animationData}
		loop={loop}
		autoplay={autoplay}
		className={className}
	/>
);
