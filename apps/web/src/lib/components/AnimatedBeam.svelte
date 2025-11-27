<script lang="ts">
    import { cn } from "$lib/utils";
    import { onMount, tick } from "svelte";

    let className: any = "";
    export { className as class };
    export let containerRef;
    export let fromRef;
    export let toRef;
    export let curvature = 0;
    export let reverse = false;
    export let duration = Math.random() * 3 + 4;
    export let delay = 0;
    export let pathColor = "gray";
    export let pathWidth = 2;
    export let pathOpacity = 0.3;
    export let gradientStartColor = "#BFDBFE";
    export let gradientStopColor = "#3B82F6";
    export let startXOffset = 0;
    export let startYOffset = 0;
    export let endXOffset = 0;
    export let endYOffset = 0;

    let id = crypto.randomUUID().slice(0, 8);
    let pathD = "";
    let svgDimensions = { width: 0, height: 0 };

    // Calculate the gradient coordinates based on the reverse prop
    let gradientCoordinates = reverse
        ? {
              x1Start: "90%",
              x1End: "-10%",
              x2Start: "100%",
              x2End: "0%",
          }
        : {
              x1Start: "10%",
              x1End: "110%",
              x2Start: "0%",
              x2End: "100%",
          };

    let updatePath = () => {
        let containerRect = containerRef?.getBoundingClientRect();
        let rectA = fromRef?.getBoundingClientRect();
        let rectB = toRef?.getBoundingClientRect();

        if (!containerRect || !rectA || !rectB) return;

        let svgWidth = containerRect.width;
        let svgHeight = containerRect.height;
        svgDimensions.width = svgWidth;
        svgDimensions.height = svgHeight;

        let startX =
            rectA.left - containerRect.left + rectA.width / 2 + startXOffset;
        let startY =
            rectA.top - containerRect.top + rectA.height / 2 + startYOffset;
        let endX =
            rectB.left - containerRect.left + rectB.width / 2 + endXOffset;
        let endY =
            rectB.top - containerRect.top + rectB.height / 2 + endYOffset;

        let controlY = startY - curvature;
        let d = `M ${startX},${startY} Q ${
            (startX + endX) / 2
        },${controlY} ${endX},${endY}`;
        pathD = d;
    };

    onMount(async () => {
        await tick().then(() => {
            updatePath();
            const resizeObserver = new ResizeObserver((entries) => {
                for (let entry of entries) {
                    updatePath();
                }
            });

            if (containerRef) {
                resizeObserver.observe(containerRef);
            }
        });
    });
</script>

<svg
    fill="none"
    width={svgDimensions.width}
    height={svgDimensions.height}
    xmlns="http://www.w3.org/2000/svg"
    class={cn(
        "pointer-events-none absolute left-0 top-0 transform-gpu stroke-2",
        className,
    )}
    viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
>
    <path
        d={pathD}
        stroke={pathColor}
        stroke-width={pathWidth}
        stroke-opacity={pathOpacity}
        stroke-linecap="round"
    />
    <path
        d={pathD}
        stroke-width={pathWidth}
        stroke={`url(#${id})`}
        stroke-opacity="1"
        stroke-linecap="round"
    />
    <defs>
        <linearGradient
            {id}
            gradientUnits="userSpaceOnUse"
            class="transform-gpu"
        >
            <stop stop-color={gradientStartColor} stop-opacity="0"></stop>
            <stop stop-color={gradientStartColor}></stop>
            <stop offset="32.5%" stop-color={gradientStopColor}></stop>
            <stop offset="100%" stop-color={gradientStopColor} stop-opacity="0"
            ></stop>
            <animate
                attributeName="x1"
                values={`${gradientCoordinates.x1Start};${gradientCoordinates.x1End}`}
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.16 1 0.3 1"
            />
            <animate
                attributeName="x2"
                values={`${gradientCoordinates.x2Start};${gradientCoordinates.x2End}`}
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
                calcMode="spline"
                keySplines="0.16 1 0.3 1"
            />
            <animate
                attributeName="y1"
                values="0%;0%"
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
            />
            <animate
                attributeName="y2"
                values="0%;0%"
                dur={`${duration}s`}
                begin={`${delay}s`}
                repeatCount="indefinite"
            />
        </linearGradient>
    </defs>
</svg>
