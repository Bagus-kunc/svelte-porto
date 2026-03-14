/**
 * Svelte Action to trigger when element enters viewport
 */
export function inView(node: HTMLElement, options: { threshold?: number; rootMargin?: string; onEnter?: () => void } = {}) {
	const threshold = options.threshold !== undefined ? options.threshold : 0.1;
	const rootMargin = options.rootMargin !== undefined ? options.rootMargin : '0px';

	let observer: IntersectionObserver;

	const handleIntersect = (entries: IntersectionObserverEntry[]) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				if (options.onEnter) options.onEnter();
				// Observer is stopped after trigger to only animate once
				observer.unobserve(node);
			}
		});
	};

	observer = new IntersectionObserver(handleIntersect, { threshold, rootMargin });
	observer.observe(node);

	return {
		destroy() {
			if (observer) {
				observer.disconnect();
			}
		}
	};
}
