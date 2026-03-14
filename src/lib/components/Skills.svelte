<script lang="ts">
	import { fade, fly, scale } from "svelte/transition";
	import { elasticOut } from "svelte/easing";
	import { inView } from "$lib/actions/inView";

	let visible = $state(false);

	const skills = [
		"HTML",
		"CSS",
		"JavaScript",
		"TypeScript",
		"React",
		"Next.js",
		"Git",
		"Tailwind",
		"Prisma",
		"Framer Motion",
		"Zod",
		"Zustand",
		"Pinia",
		"Vue.js",
		"Nuxt.js",
		"Angular",
		"Bootstrap",
		"PrimeVue",
		"Shadcn UI",
		"Service Workers",
		"i18n",
		"Svelte",
		"Astro",
	];
</script>

<section
	id="skills"
	class="skills"
	use:inView={{ threshold: 0.2, onEnter: () => (visible = true) }}
>
	<div class="container">
		{#if visible}
			<div class="section-header" in:fade={{ duration: 600 }}>
				<h2>My skills</h2>
				<p class="subtitle">
					Technologies and tools I work with to build modern web
					applications.
				</p>
			</div>

			<div class="skills-container">
				{#each skills as skill, i}
					<div
						class="skill-tag"
						style="animation-delay: {i * 0.1}s"
						in:scale={{
							duration: 1000,
							delay: 200 + i * 30,
							start: 0.5,
							easing: elasticOut,
						}}
					>
						{skill}
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.skills {
		padding: 6rem 0;
		background: rgba(30, 41, 59, 0.3);
		border-top: 1px solid var(--border-color);
		border-bottom: 1px solid var(--border-color);
	}

	.section-header {
		text-align: center;
		margin-bottom: 4rem;
	}

	.subtitle {
		color: var(--text-secondary);
		max-width: 600px;
		margin: 0 auto;
	}

	.skills-container {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem;
		justify-content: center;
		max-width: 900px;
		margin: 0 auto;
	}

	.skill-tag {
		padding: 0.75rem 1.5rem;
		background: rgba(15, 23, 42, 0.6);
		border: 1px solid rgba(255, 255, 255, 0.05);
		border-radius: 999px;
		font-weight: 500;
		color: var(--text-secondary);
		transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
		cursor: default;
		backdrop-filter: blur(4px);
		-webkit-backdrop-filter: blur(4px);
		animation: float 4s ease-in-out infinite alternate;
	}

	.skill-tag:hover {
		color: var(--text-primary);
		background: linear-gradient(
			135deg,
			rgba(56, 189, 248, 0.2),
			rgba(129, 140, 248, 0.2)
		);
		border-color: rgba(56, 189, 248, 0.6);
		transform: translateY(-5px) scale(1.1);
		box-shadow: 0 15px 30px rgba(56, 189, 248, 0.2);
		animation-play-state: paused;
	}
</style>
