<script lang="ts">
	import { spring } from 'svelte/motion';
	import { onMount } from 'svelte';
	import CursorBlob from './CursorBlob.svelte';

	// Doubling the count for a denser, smoother trail
	const blobCount = 12;
	let blobs = Array.from({ length: blobCount }, (_, i) => {
		return spring(
			{ x: -100, y: -100 },
			{
				// Much lower stiffness for "silky" follow
				stiffness: 0.12 * Math.pow(0.85, i),
				damping: 0.2 + (i * 0.05)
			}
		);
	});

	let isVisible = $state(false);
	let isHovering = $state(false);
	let mousePos = $state({ x: -100, y: -100 });

	onMount(() => {
		const handleMouseMove = (e: MouseEvent) => {
			if (!isVisible) isVisible = true;
			mousePos = { x: e.clientX, y: e.clientY };
			
			blobs.forEach(b => b.set(mousePos));
		};

		const handleMouseEnter = () => isVisible = true;
		const handleMouseLeave = () => isVisible = false;

		const handleMouseOver = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			if (target.tagName.toLowerCase() === 'a' || 
				target.tagName.toLowerCase() === 'button' ||
				target.closest('a') || 
				target.closest('button')) {
				isHovering = true;
			} else {
				isHovering = false;
			}
		};

		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('mouseenter', handleMouseEnter);
		window.addEventListener('mouseleave', handleMouseLeave);
		window.addEventListener('mouseover', handleMouseOver);

		return () => {
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('mouseenter', handleMouseEnter);
			window.removeEventListener('mouseleave', handleMouseLeave);
			window.removeEventListener('mouseover', handleMouseOver);
		};
	});
</script>

{#if isVisible}
	<div class="cursor-container">
		{#each blobs as b, i}
			<CursorBlob springStore={b} index={i} {isHovering} />
		{/each}
		
		<!-- Center point -->
		<div 
			class="cursor-dot"
			class:hovering={isHovering}
			style="transform: translate({mousePos.x}px, {mousePos.y}px)"
		></div>
	</div>
{/if}

<style>
	:global(body) {
		cursor: none;
	}

	:global(a), :global(button) {
		cursor: none;
	}

	.cursor-container {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		z-index: 99999;
	}

	.cursor-dot {
		position: absolute;
		top: 0;
		left: 0;
		width: 6px;
		height: 6px;
		background-color: white;
		border-radius: 50%;
		translate: -50% -50%;
		z-index: 1001;
		transition: transform 0.1s ease, width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
		box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
	}

	.cursor-dot.hovering {
		width: 10px;
		height: 10px;
		opacity: 0.8;
		background-color: var(--accent-primary);
	}

	@media (max-width: 768px) {
		:global(body), :global(a), :global(button) {
			cursor: auto;
		}
		.cursor-container {
			display: none;
		}
	}
</style>
