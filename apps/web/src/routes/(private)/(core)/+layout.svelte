<script lang="ts">
    import { QueryClientProvider } from "@tanstack/svelte-query";
    import { SvelteQueryDevtools } from "@tanstack/svelte-query-devtools";
    import { queryClient } from "$lib/orpc";
    import Header from "$lib/components/Header.svelte";
    import AppSidebar from "$lib/components/AppSidebar.svelte";
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import { Briefcase } from "@lucide/svelte";

    let { children } = $props();
</script>

<QueryClientProvider client={queryClient}>
    <!-- <Header /> -->
    <Sidebar.Provider>
        <AppSidebar />
        <Sidebar.Inset>
            <header
                class="flex h-16 items-center gap-2 border-b border-sidebar-border px-1 md:hidden"
            >
                <Sidebar.Trigger class="rounded-2xl" />
                <div class="flex items-center gap-2">
                    <div
                        class="flex aspect-square size-8 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-md"
                    >
                        <Briefcase class="size-4" />
                    </div>
                    <span class="font-semibold">GimmieAGig</span>
                </div>
            </header>
            <main
                class="h-full overflow-y-auto rounded-xl my-2 mr-2 p-4 bg-gradient-to-br from-white via-purple-50/30 to-purple-100/20 dark:from-gray-950 dark:via-purple-950/20 dark:to-purple-900/10 border border-sidebar-border shadow-lg"
            >
                {@render children()}
            </main>
        </Sidebar.Inset>
    </Sidebar.Provider>

    <SvelteQueryDevtools />
</QueryClientProvider>
