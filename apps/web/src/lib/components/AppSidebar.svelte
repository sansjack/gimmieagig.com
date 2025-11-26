<script lang="ts">
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import { Home, Briefcase, Search, Settings, LogOut } from "@lucide/svelte";

    const menuItems = [
        {
            title: "Home",
            url: "/",
            icon: Home,
        },
        {
            title: "Find Gigs",
            url: "/gigs",
            icon: Briefcase,
        },
        {
            title: "Search",
            url: "/search",
            icon: Search,
        },
    ];
</script>

<Sidebar.Root variant="floating" collapsible="icon" class="">
    <Sidebar.Header class="border-b border-sidebar-border/50 py-4">
        <Sidebar.Menu>
            <Sidebar.MenuItem>
                <Sidebar.MenuButton
                    size="lg"
                    class="data-[state=open]:bg-sidebar-accent"
                >
                    {#snippet child({ props })}
                        <a href="/" {...props}>
                            <div
                                class="flex aspect-square size-8 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-sidebar-primary-foreground shadow-md"
                            >
                                <Briefcase class="size-4" />
                            </div>
                            <div
                                class="grid flex-1 text-left text-sm leading-tight"
                            >
                                <span class="truncate font-semibold"
                                    >GimmieAGig</span
                                >
                                <span
                                    class="truncate text-xs text-sidebar-foreground/70"
                                    >Find your next gig</span
                                >
                            </div>
                        </a>
                    {/snippet}
                </Sidebar.MenuButton>
            </Sidebar.MenuItem>
        </Sidebar.Menu>
    </Sidebar.Header>

    <Sidebar.Content class="px-2 py-4">
        <Sidebar.Group>
            <Sidebar.GroupContent>
                <Sidebar.Menu>
                    {#each menuItems as item (item.title)}
                        <Sidebar.MenuItem>
                            <Sidebar.MenuButton
                                class="rounded-2xl transition-all duration-200 hover:scale-[1.02] data-[active=true]:bg-sidebar-accent data-[active=true]:shadow-sm"
                            >
                                {#snippet child({ props })}
                                    <a href={item.url} {...props}>
                                        <item.icon class="size-5" />
                                        <span class="font-medium"
                                            >{item.title}</span
                                        >
                                    </a>
                                {/snippet}
                            </Sidebar.MenuButton>
                        </Sidebar.MenuItem>
                    {/each}
                </Sidebar.Menu>
            </Sidebar.GroupContent>
        </Sidebar.Group>
    </Sidebar.Content>

    <Sidebar.Footer class="border-t border-sidebar-border/50 py-4">
        <Sidebar.Menu>
            <Sidebar.MenuItem>
                <Sidebar.MenuButton
                    class="rounded-2xl transition-all duration-200 hover:scale-[1.02]"
                >
                    {#snippet child({ props })}
                        <a href="/settings" {...props}>
                            <Settings class="size-5" />
                            <span class="font-medium">Settings</span>
                        </a>
                    {/snippet}
                </Sidebar.MenuButton>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
                <Sidebar.MenuButton
                    class="rounded-2xl transition-all duration-200 hover:scale-[1.02] hover:bg-red-500/10 hover:text-red-500"
                >
                    {#snippet child({ props })}
                        <button type="button" {...props}>
                            <LogOut class="size-5" />
                            <span class="font-medium">Logout</span>
                        </button>
                    {/snippet}
                </Sidebar.MenuButton>
            </Sidebar.MenuItem>
        </Sidebar.Menu>
    </Sidebar.Footer>

    <!-- <Sidebar.Rail /> -->
</Sidebar.Root>
