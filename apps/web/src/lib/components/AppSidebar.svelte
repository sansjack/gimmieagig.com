<script lang="ts">
    import * as Sidebar from "$lib/components/ui/sidebar/index.js";
    import {
        Home,
        Briefcase,
        Search,
        Settings,
        LogOut,
        Palette,
        UserPlus,
        MessageCircle,
        Pin,
    } from "@lucide/svelte";
    import { type AppMode, appMode } from "$lib/state/appmode.svelte";
    import * as Avatar from "$lib/components/ui/avatar/index.js";
    import * as Menubar from "$lib/components/ui/menubar/index.js";
    import Button from "./ui/button/button.svelte";
    import * as ButtonGroup from "$lib/components/ui/button-group/index.js";
    import { flip } from "svelte/animate";
    import { fade, fly } from "svelte/transition";
    import { page } from "$app/state";

    const huntingItems = [
        {
            title: "Home",
            url: "/home",
            icon: Home,
        },
        {
            title: "My Gigs",
            url: "/my-gigs",
            icon: Pin,
        },
        {
            title: "Portfolio",
            url: "/portfolio",
            icon: Palette,
        },
        {
            title: "Messages",
            url: "/messages",
            icon: MessageCircle,
        },
        {
            title: "Search",
            url: "/search",
            icon: Search,
        },
    ];

    const hiringItems = [
        {
            title: "Home",
            url: "/home",
            icon: Home,
        },
        {
            title: "Create A Gig",
            url: "/create-gig",
            icon: Briefcase,
        },
        {
            title: "Profile",
            url: "/profile",
            icon: Palette,
        },
        {
            title: "Messages",
            url: "/messages",
            icon: MessageCircle,
        },
        {
            title: "Search",
            url: "/search",
            icon: Search,
        },
    ];

    let menuItems = $derived(appMode.isHunting() ? huntingItems : hiringItems);

    const onModeChange = (mode: AppMode) => {
        appMode.setMode(mode);
    };

    const isCurrentRoute = (url: string) => {
        return page.url.pathname === url;
    };
</script>

<Sidebar.Root
    variant="floating"
    collapsible="icon"
    class={appMode.mode === "hiring"
        ? "bg-gradient-to-br from-green-50/50 via-green-50/30 to-green-100/20 !border-green-200  transition-all duration-300"
        : "bg-gradient-to-br from-blue-50/50 via-blue-50/30 to-blue-100/20 !border-blue-200 transition-all duration-300"}
>
    <Sidebar.Header class="border-b  border-sidebar-border/50 py-4">
        <div class="flex items-center justify-center">
            <ButtonGroup.Root orientation="horizontal">
                <Button
                    onclick={() => onModeChange("hunting")}
                    class={[
                        "text-sm",
                        {
                            "bg-blue-200 hover:bg-blue-200":
                                appMode.getMode() === "hunting",
                        },
                    ]}
                    variant="outline"
                    size="sm"><Search />Hunting</Button
                >
                <Button
                    onclick={() => onModeChange("hiring")}
                    class={[
                        "text-sm",
                        {
                            "bg-green-200 hover:bg-green-200":
                                appMode.mode === "hiring",
                        },
                    ]}
                    variant="outline"
                    size="sm"><UserPlus /> Hiring</Button
                >
            </ButtonGroup.Root>
        </div>
        <Sidebar.Menu>
            <Sidebar.MenuItem>
                <Sidebar.MenuButton
                    size="lg"
                    class="data-[state=open]:bg-sidebar-accent"
                >
                    {#snippet child({ props })}
                        <a href="/account" {...props}>
                            <div
                                class="flex aspect-square size-8 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 text-sidebar-primary-foreground shadow-md"
                            >
                                <Avatar.Root>
                                    <Avatar.Image
                                        src="https://github.com/sansjack.png"
                                        alt="@sansjack"
                                    />
                                    <Avatar.Fallback>CN</Avatar.Fallback>
                                </Avatar.Root>
                            </div>
                            <div
                                class="grid flex-1 text-left text-sm leading-tight"
                            >
                                <span class="truncate font-semibold"
                                    >Jack Sansom</span
                                >
                                <span
                                    class="flex flex-row truncate text-xs text-sidebar-foreground/70 items-center gap-0.5"
                                    >United Kingdom</span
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
                    {#each menuItems as item, i (item.url)}
                        <div
                            in:fly={{ x: -20, duration: 300, delay: i * 100 }}
                            out:fly={{ x: 20, duration: 1 }}
                            animate:flip={{ duration: 1000 }}
                        >
                            <Sidebar.MenuItem>
                                <Sidebar.MenuButton
                                    class={[
                                        "rounded-2xl transition-all duration-200 hover:scale-[1.02] data-[active=true]:bg-sidebar-accent data-[active=true]:shadow-sm",
                                        // Add a theme based on app mode
                                        {
                                            "bg-green-200/50 hover:bg-green-200/50":
                                                isCurrentRoute(item.url) &&
                                                appMode.mode === "hiring",
                                        },
                                        {
                                            "bg-blue-200/50 hover:bg-blue-200/50":
                                                isCurrentRoute(item.url) &&
                                                appMode.mode === "hunting",
                                        },
                                    ]}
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
                        </div>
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
