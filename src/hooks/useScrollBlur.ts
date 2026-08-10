import { useEffect, useRef, type RefObject } from "react";

type Options = {
	threshold: number;
	range: number;
	maxBlur: number;
	fadeOut?: boolean;
};

export const useScrollBlur = <T extends HTMLElement>({
	threshold,
	range,
	maxBlur,
	fadeOut = false,
}: Options): RefObject<T | null> => {
	const ref = useRef<T>(null);

	useEffect(() => {
		let frameId: number | null = null;

		const update = () => {
			frameId = null;
			const element = ref.current;
			if (!element) return;
			const progress = Math.min(
				Math.max((window.scrollY - threshold) / range, 0),
				1,
			);
			const blur = progress * maxBlur;
			// スクロールのたびに再描画させないため直接書き換える
			// blurが0のときは空文字にしてGPUレイヤーを保持しないようにする
			element.style.filter = blur > 0 ? `blur(${blur}px)` : "";
			if (fadeOut) {
				element.style.opacity = String(1 - progress);
			}
		};

		const handleScroll = () => {
			if (frameId === null) {
				frameId = requestAnimationFrame(update);
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });
		// 最初のスクロールイベントより前に現在位置を反映する
		update();

		return () => {
			window.removeEventListener("scroll", handleScroll);
			if (frameId !== null) {
				cancelAnimationFrame(frameId);
			}
		};
	}, [threshold, range, maxBlur, fadeOut]);

	return ref;
};
