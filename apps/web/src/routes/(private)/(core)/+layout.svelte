<script lang="ts">
    import { QueryClientProvider } from "@tanstack/svelte-query";
    import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools";
    import { queryClient } from "$lib/orpc";
    import Header from "$lib/components/Header.svelte";
    import AppSidebar from "$lib/components/AppSidebar.svelte";
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";

    let { children } = $props();

</script>

<QueryClientProvider client={queryClient}>
    <div class="grid h-svh grid-rows-[auto_1fr]">
        <!-- <Header /> -->
        <Sidebar.Provider>
            <AppSidebar />
        </Sidebar.Provider>
        <main class="overflow-y-auto">
            {@render children()}
        </main>
    </div>
    <SvelteQueryDevtools />
</QueryClientProvider>
