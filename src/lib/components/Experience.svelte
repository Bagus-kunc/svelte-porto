<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { backOut } from 'svelte/easing';
	import { inView } from '$lib/actions/inView';

	let visible = $state(false);

	const experiences = [
		{
			role: 'Frontend Developer',
			company: 'PT Dynamic Talenta Navigator',
			location: 'Semarang, Indonesia (Onsite)',
			desc: 'Led frontend development for modern web applications using Next.js, Nuxt.js, and Angular. Integrated component libraries like PrimeVue, focusing on performance and maintainability.',
			period: 'Full-time'
		},
		{
			role: 'Frontend Developer Intern',
			company: 'PT Dynamic Talenta Navigator',
			location: 'Semarang, Indonesia (Onsite)',
			desc: 'Contributed to the development of web features using Next.js, Zustand, Zod, and Shadcn UI. Focused on building reusable components and handling form validation with modern best practices.',
			period: 'Internship'
		}
	];
</script>

<section id="experience" class="experience" use:inView={{ threshold: 0.2, onEnter: () => visible = true }}>
	<div class="container">
		{#if visible}
			<div class="section-header" in:fade={{ duration: 600 }}>
				<h2>My Experiences</h2>
			</div>

			<div class="timeline">
				{#each experiences as exp, i}
					<div 
						class="timeline-item"
						in:fly={{ x: i % 2 === 0 ? -100 : 100, duration: 1000, delay: 200 + (i * 200), easing: backOut }}
					>
						<div class="timeline-dot"></div>
						<div class="timeline-content glass-panel">
							<div class="role-header">
								<h3>{exp.role}</h3>
								<span class="period-badge">{exp.period}</span>
							</div>
							<p class="company">{exp.company}</p>
							<p class="location">{exp.location}</p>
							<p class="desc">{exp.desc}</p>
						</div>
					</div>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.experience {
		padding: 6rem 0;
		background: rgba(15, 23, 42, 0.5);
	}

	.section-header {
		text-align: center;
		margin-bottom: 5rem;
	}

	.timeline {
		position: relative;
		max-width: 800px;
		margin: 0 auto;
		padding: 2rem 0;
	}

	.timeline::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: 2rem;
		width: 2px;
		background: rgba(255, 255, 255, 0.1);
	}

	@media (max-width: 768px) {
		.timeline::before {
			left: 1rem;
		}
	}

	.timeline-item {
		position: relative;
		margin-bottom: 4rem;
		padding-left: 5rem;
	}

	@media (max-width: 768px) {
		.timeline-item {
			padding-left: 3rem;
		}
	}

	.timeline-item:last-child {
		margin-bottom: 0;
	}

	.timeline-dot {
		position: absolute;
		left: 1.5rem;
		top: 0;
		width: 1.2rem;
		height: 1.2rem;
		border-radius: 50%;
		background: var(--accent-primary);
		box-shadow: 0 0 20px var(--accent-primary);
		border: 4px solid var(--bg-secondary);
		animation: pulse 2s infinite;
	}

	@media (max-width: 768px) {
		.timeline-dot {
			left: 0.5rem;
		}
	}

	.timeline-content {
		padding: 2rem;
		position: relative;
		transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.4s ease, box-shadow 0.4s ease;
	}

	.timeline-item:hover .timeline-content {
		transform: translateX(15px) scale(1.02);
		border-color: rgba(56, 189, 248, 0.5);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), -5px 0 20px rgba(56, 189, 248, 0.1);
	}

	.role-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 1rem;
		margin-bottom: 0.5rem;
		flex-wrap: wrap;
	}

	.role-header h3 {
		color: var(--text-primary);
		font-size: 1.4rem;
	}

	.period-badge {
		background: rgba(129, 140, 248, 0.15);
		color: var(--accent-secondary);
		padding: 0.25rem 0.75rem;
		border-radius: 1rem;
		font-size: 0.85rem;
		font-weight: 500;
	}

	.company {
		color: var(--accent-primary);
		font-weight: 500;
		font-size: 1.1rem;
		margin-bottom: 0.25rem;
	}

	.location {
		color: var(--text-secondary);
		font-size: 0.9rem;
		margin-bottom: 1.5rem;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.desc {
		color: var(--text-secondary);
		line-height: 1.7;
	}
</style>
