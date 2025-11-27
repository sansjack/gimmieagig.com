<script lang="ts">
    import { cn } from "$lib/utils";

    let className: any = "";
    export { className as class };

    let circleRef: HTMLDivElement;
    export { circleRef as ref };
</script>

<div
    bind:this={circleRef}
    class={cn(
        "z-10 flex h-16 w-fit items-center justify-center rounded-xl bg-white border-2 dark:bg-background p-3 shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] dark:hover:border-cyan-300 dark:hover:bg-[#051a22] transition-all duration-200 cursor-pointer",
        className,
    )}
>
    
    <slot></slot>
</div>
