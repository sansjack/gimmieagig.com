<script lang="ts">
    import { cn } from "$lib/utils";
    import AnimatedBeam from "../AnimatedBeam.svelte";
    import Circle from "../Circle.svelte";
    import { LinearText, Github } from "$lib/icons/brands";
    import type { Component } from "svelte";
    import Button from "../ui/button/button.svelte";

    let containerRef: HTMLDivElement;
    let userDivRef: HTMLDivElement;

    interface IconItem {
        id: string;
        component: Component;
        href?: string;
        ref?: HTMLAnchorElement;
    }

    export let icons: IconItem[] = [
        { id: "linear", component: LinearText },
        { id: "github", component: Github },
    ];

    let className: any = "";
    export { className as class };
</script>

<div
    bind:this={containerRef}
    class={cn(
        "relative flex items-center justify-center overflow-hidden w-full h-full",
        className,
    )}
>
    <!--  Gradient Line -->
    <div
        class="absolute right-5 top-0 h-px w-full bg-gradient-to-l from-transparent via-white/30 via-10% to-transparent"
    />

    <!-- Animated Beams (rendered first so they appear behind) -->
    {#each icons as icon}
        {#if icon.ref}
            <AnimatedBeam
                bind:containerRef
                bind:fromRef={icon.ref}
                bind:toRef={userDivRef}
            />
        {/if}
    {/each}

    <!-- Main Component  -->

    <div
        class="flex h-full w-full flex-row gap-24 sm:gap-32 lg:gap-48 xl:gap-64 justify-center max-w-7xl items-center"
    >
        <div class="flex flex-col justify-center gap-3 sm:gap-4 lg:gap-5 z-1">
            {#each icons as icon (icon.id)}
                <a
                    href={icon.href || "#"}
                    bind:this={icon.ref}
                    class="group relative inline-flex flex-col items-center justify-center gap-2 sm:gap-2.5 lg:gap-3 w-full rounded-xl border border-border/50 bg-background/95 backdrop-blur-sm p-2 lg:p-3 xl:p-5 shadow-sm hover:shadow-md transition-all duration-200 hover:border-border hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                    <icon.component
                        class="w-12 h-auto sm:h-auto md:w-14 md:h-auto lg:w-16 lg:h-auto xl:w-20 xl:h-auto transition-transform duration-200 group-hover:scale-105"
                    />
                    <div class="flex items-center gap-1.5">
                        <div
                            class="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"
                        ></div>

                        <span
                            class="text-[10px] sm:text-xs lg:text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors"
                        >
                            Connected
                        </span>
                    </div>
                </a>
            {/each}
        </div>
        <div class="flex flex-col justify-center">
            <!-- User Circle -->
            <div
                class="bg-red-500 rounded-full size-16 sm:size-20 lg:size-24 xl:size-32 z-0"
                bind:this={userDivRef}
            ></div>
        </div>
    </div>
</div>
