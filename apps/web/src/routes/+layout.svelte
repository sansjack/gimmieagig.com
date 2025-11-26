<script lang="ts">
    import { QueryClientProvider } from "@tanstack/svelte-query";
    import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools";
    import "../app.css";
    import { queryClient } from "$lib/orpc";
    import Header from "$lib/components/Header.svelte";

    let { children } = $props();
</script>

<QueryClientProvider client={queryClient}>
    <div class="grid h-svh grid-rows-[auto_1fr]">
        <main class="overflow-y-auto">
            {@render children()}
        </main>
    </div>
    <SvelteQueryDevtools />
</QueryClientProvider>
