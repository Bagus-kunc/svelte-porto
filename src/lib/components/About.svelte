<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { inView } from '$lib/actions/inView';

	let visible = $state(false);
</script>

<section id="about" class="about" use:inView={{ threshold: 0.2, onEnter: () => visible = true }}>
	<div class="container">
		{#if visible}
			<div class="about-grid">
				<div class="about-content" in:fly={{ x: -30, duration: 800, delay: 200 }}>
					<h2>About me</h2>
					<div class="prose">
						<p>I'm a Frontend Web Developer with over a year of professional experience, starting as an intern and growing into a full-time role. My daily work involves building interactive, responsive, and accessible web applications that prioritize user experience.</p>
						<p>My journey into tech began after I graduated with a Bachelor's degree in Fisheries from Pekalongan University. While my academic background isn't in computer science, my passion for problem-solving and continuous learning led me to explore programming—particularly frontend development.</p>
						<p>During my time at university, I participated in a leadership-focused student organization and served as a teaching assistant for two semesters. These experiences played a key role in building the discipline, teamwork, and communication skills I carry into my professional career today.</p>
						<p>Whether it's collaborating with a team or working independently, I thrive on turning ideas into functional and aesthetic digital experiences.</p>
					</div>
				</div>
				
				<div class="about-visual" in:fly={{ x: 30, duration: 800, delay: 400 }}>
					<div class="glass-panel image-placeholder">
						<div class="abstract-shape">
							BKA
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</section>

<style>
	.about {
		padding: 6rem 0;
		position: relative;
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1.2fr 0.8fr;
		gap: 4rem;
		align-items: center;
	}

	@media (max-width: 900px) {
		.about-grid {
			grid-template-columns: 1fr;
		}
	}

	.prose p {
		margin-bottom: 1.5rem;
		color: var(--text-secondary);
		font-size: 1.05rem;
		line-height: 1.8;
	}

	.prose p:last-child {
		margin-bottom: 0;
	}

	.about-visual {
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.image-placeholder {
		width: 100%;
		aspect-ratio: 4/5;
		max-width: 400px;
		display: flex;
		justify-content: center;
		align-items: center;
		overflow: hidden;
		position: relative;
		border: 1px solid rgba(129, 140, 248, 0.3);
		box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
		background: linear-gradient(145deg, rgba(30, 41, 59, 0.8), rgba(15, 23, 42, 0.9));
	}
	
	.abstract-shape {
		font-size: 5rem;
		font-weight: 800;
		background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
		-webkit-background-clip: text;
		background-clip: text;
		-webkit-text-fill-color: transparent;
		opacity: 0.1;
		transform: rotate(-10deg);
	}
	
	.image-placeholder::before {
		content: '';
		position: absolute;
		top: -50%;
		left: -50%;
		width: 200%;
		height: 200%;
		background: radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 60%);
		animation: rotate 10s linear infinite;
	}
	
	@keyframes rotate {
		from { transform: rotate(0deg); }
		to { transform: rotate(360deg); }
	}
</style>
