<script lang="ts">
	import type { Spring } from 'svelte/motion';

	let { springStore, index, isHovering } = $props<{
		springStore: Spring<{ x: number, y: number }>;
		index: number;
		isHovering: boolean;
	}>();
</script>

<div 
	class="cursor-blob"
	class:hovering={isHovering}
	style="
		transform: translate({$springStore.x}px, {$springStore.y}px);
		width: {28 - index * 1.8}px;
		height: {28 - index * 1.8}px;
		opacity: {Math.max(0.1, 0.8 - index * 0.06)};
		z-index: {1000 - index};
		background: {index % 2 === 0 ? 'var(--accent-primary)' : 'var(--accent-secondary)'};
		filter: blur({index * 1.2}px);
	"
></div>

<style>
	.cursor-blob {
		position: absolute;
		top: 0;
		left: 0;
		border-radius: 50%;
		translate: -50% -50%;
		mix-blend-mode: screen;
		box-shadow: 0 0 20px rgba(56, 189, 248, 0.2);
		transition: width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
		pointer-events: none;
	}

	.cursor-blob.hovering {
		width: 40px !important;
		height: 40px !important;
		opacity: 0.3 !important;
		filter: blur(10px) !important;
	}
</style>
