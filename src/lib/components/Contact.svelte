<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { backOut } from 'svelte/easing';
	import { inView } from '$lib/actions/inView';

	let visible = $state(false);
</script>

<section id="contact" class="contact" use:inView={{ threshold: 0.3, onEnter: () => visible = true }}>
	<div class="container">
		{#if visible}
			<div class="contact-card glass-panel float-anim" in:fly={{ y: 80, duration: 1000, delay: 200, easing: backOut }}>
				<div class="contact-content">
					<h2>Let's work together</h2>
					<p class="contact-desc">
						I'm currently available for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
					</p>
					
					<a href="mailto:baguskuncoro003@gmail.com" class="button-primary mail-button">
						Say Hello
						<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-left: 8px;"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
					</a>
				</div>

				<div class="tech-info" in:fade={{ duration: 600, delay: 600 }}>
					<p>This version is built with SvelteKit, Vanilla CSS, and Svelte Transitions.</p>
					<p class="meta-note">(Original site built with React & Next.js)</p>
				</div>
			</div>
			
			<div class="background-elements">
				<div class="circle circle-1"></div>
				<div class="circle circle-2"></div>
			</div>
		{/if}
	</div>
</section>

<style>
	.contact {
		padding: 8rem 0;
		position: relative;
		overflow: hidden;
	}

	.contact-card {
		position: relative;
		z-index: 10;
		max-width: 800px;
		margin: 0 auto;
		text-align: center;
		padding: 4rem 2rem;
		background: linear-gradient(180deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.9) 100%);
		border: 1px solid rgba(129, 140, 248, 0.2);
		box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
	}

	.contact-desc {
		color: var(--text-secondary);
		font-size: 1.1rem;
		max-width: 500px;
		margin: 0 auto 2.5rem auto;
		line-height: 1.7;
	}

	.mail-button {
		font-size: 1.1rem;
		padding: 1rem 2.5rem;
	}

	.tech-info {
		margin-top: 4rem;
		padding-top: 2rem;
		border-top: 1px solid rgba(255, 255, 255, 0.05);
		color: var(--text-secondary);
		font-size: 0.9rem;
	}

	.meta-note {
		margin-top: 0.5rem;
		opacity: 0.6;
		font-size: 0.8rem;
	}

	.background-elements {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: 1;
		pointer-events: none;
	}

	.circle {
		position: absolute;
		border-radius: 50%;
		filter: blur(80px);
		z-index: 1;
		opacity: 0.3;
	}

	.circle-1 {
		top: 50%;
		left: 10%;
		width: 300px;
		height: 300px;
		background: var(--accent-secondary);
		transform: translateY(-50%);
		animation: float 5s ease-in-out infinite alternate;
	}

	.circle-2 {
		top: 50%;
		right: 10%;
		width: 400px;
		height: 400px;
		background: var(--accent-primary);
		transform: translateY(-50%);
		animation: float 7s ease-in-out infinite alternate-reverse;
	}
</style>
