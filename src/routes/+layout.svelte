<script lang="ts">
	import '../app.css';
	import Cursor from '$lib/components/Cursor.svelte';
	import { fade } from 'svelte/transition';
	
	let { children } = $props();

	let y = $state(0);
</script>

<svelte:window bind:scrollY={y} />

<Cursor />

<nav class="navbar" class:scrolled={y > 50} in:fade={{ duration: 800, delay: 200 }}>
	<div class="container nav-container">
		<a href="#top" class="logo">Bagus<span class="text-gradient">.</span></a>
		<ul class="nav-links">
			<li><a href="#about">About</a></li>
			<li><a href="#projects">Projects</a></li>
			<li><a href="#skills">Skills</a></li>
			<li><a href="#experience">Experience</a></li>
			<li><a href="#contact" class="nav-cta">Contact me</a></li>
		</ul>
	</div>
</nav>

<main>
	{#key "main-content"}
		<div in:fade={{ duration: 600, delay: 400 }}>
			{@render children()}
		</div>
	{/key}
</main>

<footer>
	<div class="container footer-content">
		<p>&copy; {new Date().getFullYear()} Bagus Kuncoro Aziz. Built with SvelteKit & Vanilla CSS.</p>
		<p class="footer-note">Inspired by <a href="https://mypkunc.vercel.app/" target="_blank" rel="noopener noreferrer">mypkunc</a></p>
	</div>
</footer>

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		z-index: 100;
		padding: 1.5rem 0;
		transition: all 0.3s ease;
		background: transparent;
	}

	.navbar.scrolled {
		padding: 1rem 0;
		background: rgba(15, 23, 42, 0.8);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border-color);
		box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
	}

	.nav-container {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.logo {
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.5px;
	}

	.nav-links {
		display: flex;
		gap: 2rem;
		align-items: center;
	}

	.nav-links a {
		font-size: 0.95rem;
		font-weight: 500;
		opacity: 0.8;
	}

	.nav-links a:hover {
		opacity: 1;
	}

	.nav-cta {
		padding: 0.5rem 1.2rem;
		border-radius: 6px;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid var(--border-color);
		transition: all 0.3s ease !important;
	}

	.nav-cta:hover {
		background: rgba(56, 189, 248, 0.1);
		border-color: var(--accent-primary);
		transform: translateY(-1px);
	}

	footer {
		padding: 3rem 0;
		border-top: 1px solid var(--border-color);
		margin-top: 5rem;
		text-align: center;
		color: var(--text-secondary);
	}

	.footer-content p {
		margin-bottom: 0.5rem;
	}

	.footer-note {
		font-size: 0.85rem;
		opacity: 0.7;
	}

	@media (max-width: 768px) {
		.nav-links {
			display: none; /* In a real app we'd add a hamburger menu */
		}
	}
</style>
