<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { elasticOut, backOut } from 'svelte/easing';
	import { inView } from '$lib/actions/inView';

	let visible = $state(false);
</script>

<section id="top" class="hero" use:inView={{ onEnter: () => visible = true }}>
	<div class="container hero-content">
		{#if visible}
			<div class="hero-badge float-anim" in:fly={{ y: 50, duration: 1200, delay: 200, easing: backOut }}>
				<span class="badge-dot"></span> Available for work
			</div>
			
			<h1 class="float-anim-delay" in:fly={{ y: 50, duration: 1200, delay: 400, easing: backOut }}>
				Hello, I'm <br/>
				<span class="highlight">Bagus Kuncoro Aziz</span>.
			</h1>
			
			<p class="subtitle" in:fade={{ duration: 1000, delay: 800 }}>
				A passionate front-end Developer based in Pekalongan, Indonesia.
			</p>
			
			<div class="cta-buttons" in:fly={{ y: 50, duration: 1000, delay: 1000, easing: backOut }}>
				<a href="https://mypkunc.vercel.app/CV.pdf" target="_blank" class="button-primary">Download CV</a>
				<a href="#contact" class="button-outline">Contact me</a>
			</div>
		{/if}
	</div>
	
	<!-- Background decoration -->
	<div class="glow glow-1"></div>
	<div class="glow glow-2"></div>
</section>

<style>
	.hero {
		position: relative;
		min-height: 100vh;
		display: flex;
		align-items: center;
		padding-top: 5rem; /* Account for navbar */
		overflow: hidden;
	}

	.hero-content {
		position: relative;
		z-index: 10;
		max-width: 800px;
	}

	.hero-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		background: rgba(56, 189, 248, 0.1);
		border: 1px solid rgba(56, 189, 248, 0.2);
		border-radius: 2rem;
		font-size: 0.875rem;
		color: var(--accent-primary);
		margin-bottom: 2rem;
	}

	.badge-dot {
		width: 8px;
		height: 8px;
		background-color: var(--accent-primary);
		border-radius: 50%;
		box-shadow: 0 0 10px var(--accent-primary);
		animation: pulse 2s infinite;
	}

	@keyframes pulse {
		0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.7); }
		70% { transform: scale(1); box-shadow: 0 0 0 10px rgba(56, 189, 248, 0); }
		100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
	}

	.highlight {
		color: var(--accent-primary);
		text-shadow: 0 0 30px rgba(56, 189, 248, 0.3);
	}

	.subtitle {
		font-size: clamp(1.1rem, 2vw, 1.5rem);
		color: var(--text-secondary);
		margin-bottom: 3rem;
		max-width: 600px;
		line-height: 1.6;
	}

	.cta-buttons {
		display: flex;
		gap: 1rem;
		flex-wrap: wrap;
	}

	.glow {
		position: absolute;
		border-radius: 50%;
		filter: blur(100px);
		z-index: 1;
		opacity: 0.5;
	}

	.glow-1 {
		top: -10%;
		right: -5%;
		width: 500px;
		height: 500px;
		background: rgba(56, 189, 248, 0.2);
		animation: float 6s ease-in-out infinite alternate;
	}

	.glow-2 {
		bottom: 10%;
		left: -10%;
		width: 600px;
		height: 600px;
		background: rgba(129, 140, 248, 0.2);
		animation: float 8s ease-in-out infinite alternate-reverse;
	}

	@media (max-width: 768px) {
		.hero {
			min-height: 80vh;
			text-align: center;
		}

		.hero-content {
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		.cta-buttons {
			justify-content: center;
		}
	}
</style>
