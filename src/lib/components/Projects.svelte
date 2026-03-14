<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { backOut } from 'svelte/easing';
	import { inView } from '$lib/actions/inView';

	let visible = $state(false);

	const projects = [
		{
			title: 'JPrefund',
			desc: 'A web that allows international tourists shopping in Japan to easily claim tax refunds by submitting purchase details online.',
			tech: ['Next.js', 'Tailwind', 'Zod', 'Zustand', 'Framer Motion'],
			link: 'https://jprefund-test.vercel.app/'
		},
		{
			title: 'Aichi Gurutto',
			desc: 'An interactive gacha web app, allowing users to earn points and unlock characters for voucher rewards.',
			tech: ['Nuxt.js', 'Tailwind', 'Pinia', 'PrimeVue'],
			link: 'https://aichi-gurutto.dela-kuji.jp/'
		},
		{
			title: 'SIMRIS Infovesta',
			desc: 'A web to manage and display data with tables and charts, making it easier to view and organize investment data.',
			tech: ['Nuxt.js', 'Chart.js', 'Pinia', 'PrimeVue'],
			link: 'https://manrisk-test.vercel.app/'
		},
		{
			title: 'Kunc Store',
			desc: 'An online shop website that showcases products, authentication, search, product details, and payment.',
			tech: ['Next.js', 'Tailwind CSS'],
			link: 'https://kunc-store.vercel.app/'
		},
		{
			title: 'Rent Car',
			desc: 'Showcases comprehensive car details, leveraging an open-source API.',
			tech: ['Next.js', 'Tailwind CSS'],
			link: 'https://car-showcase-eight-hazel.vercel.app/'
		},
		{
			title: 'Diamond Clinic',
			desc: 'A web that showcases various skincare and beauty treatments with images.',
			tech: ['Nuxt.js', 'Tailwind CSS', 'PrimeVue'],
			link: 'https://clinic-test-v1.vercel.app/'
		}
	];
</script>

<section id="projects" class="projects" use:inView={{ threshold: 0.1, onEnter: () => visible = true }}>
	<div class="container">
		{#if visible}
			<div class="section-header" in:fade={{ duration: 600 }}>
				<h2>Featured Projects</h2>
			</div>

			<div class="projects-grid">
				{#each projects as project, i}
					<a 
						href={project.link} 
						target="_blank" 
						rel="noopener noreferrer" 
						class="project-card glass-panel"
						in:fly={{ y: 80, duration: 800, delay: 200 + (i * 100), easing: backOut }}
					>
						<div class="card-content">
							<h3 class="project-title">{project.title}</h3>
							<p class="project-desc">{project.desc}</p>
							
							<div class="tech-stack">
								{#each project.tech as t}
									<span class="tech-badge">{t}</span>
								{/each}
							</div>
						</div>
						
						<div class="card-hover-indicator">
							<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
						</div>
					</a>
				{/each}
			</div>
		{/if}
	</div>
</section>

<style>
	.projects {
		padding: 6rem 0;
	}

	.section-header {
		margin-bottom: 4rem;
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
		gap: 2rem;
	}

	.project-card {
		position: relative;
		padding: 2rem;
		display: flex;
		flex-direction: column;
		height: 100%;
		border: 1px solid rgba(255, 255, 255, 0.05);
		transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), border-color 0.4s ease, box-shadow 0.4s ease;
		overflow: hidden;
	}

	.project-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 4px;
		background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
		transform: scaleX(0);
		transform-origin: left;
		transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
	}

	.project-card:hover {
		transform: translateY(-12px) scale(1.02);
		border-color: rgba(56, 189, 248, 0.5);
		box-shadow: 0 30px 60px rgba(0, 0, 0, 0.4), 0 0 20px rgba(56, 189, 248, 0.2);
	}

	.project-card:hover::before {
		transform: scaleX(1);
	}

	.card-content {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	.project-title {
		font-size: 1.5rem;
		margin-bottom: 1rem;
		color: var(--text-primary);
	}

	.project-card:hover .project-title {
		color: var(--accent-primary);
	}

	.project-desc {
		color: var(--text-secondary);
		margin-bottom: 2rem;
		flex: 1;
		font-size: 0.95rem;
	}

	.tech-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.tech-badge {
		font-size: 0.75rem;
		padding: 0.25rem 0.75rem;
		background: rgba(15, 23, 42, 0.8);
		border-radius: 4px;
		color: rgba(248, 250, 252, 0.8);
		border: 1px solid rgba(255, 255, 255, 0.05);
	}

	.card-hover-indicator {
		position: absolute;
		top: 1.5rem;
		right: 1.5rem;
		opacity: 0;
		color: var(--accent-primary);
		transform: translate(-10px, 10px);
		transition: all 0.3s ease;
	}

	.project-card:hover .card-hover-indicator {
		opacity: 1;
		transform: translate(0, 0);
	}
</style>
