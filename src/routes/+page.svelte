<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import About from '$lib/components/About.svelte';
	import Projects from '$lib/components/Projects.svelte';
	import Skills from '$lib/components/Skills.svelte';
	import Experience from '$lib/components/Experience.svelte';
	import Contact from '$lib/components/Contact.svelte';
</script>

<svelte:head>
	<title>Bagus Kunc | Svelte Portfolio</title>
	<meta name="description" content="Portfolio of Bagus Kuncoro Aziz, Frontend Developer based in Indonesia. Built with SvelteKit." />
</svelte:head>

<div class="page-wrapper">
	<Hero />
	<About />
	<Projects />
	<Skills />
	<Experience />
	<Contact />
</div>

<style>
	.page-wrapper {
		display: flex;
		flex-direction: column;
		gap: 2rem;
	}
</style>
