const regions = {
    frontalLobe: {
        name: "Frontal Lobe",
        func: `The Frontal Lobe is responsible for executive function, which includes planning and organization, as well as voluntary
        movement. It also controls personality and social skills.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, executive function for complex tasks like paying bills or following multi-step instructions declines. Working memory becomes weaker.",
            "In middle stage Alzheimer's, the ability to make safe decisions, such as choosing appropriate clothing, becomes strongly impaired. Personality and social behavior change drastically.",
            "In late stage Alzheimer's, patients often lose the ability to speak or move voluntarily, and totally lose executive function.",
        ],
    },
    parietalLobe: {
        name: "Parietal Lobe",
        func: `The parietal lobe processes sensory information, spatial awareness, and learned motor skills. It allows for spatial navigation
        as well as reading, writing, and mathematics.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, patients experience trouble navigating and working with numbers. They may struggle to find their way even in familiar spaces.",
            "In middle stage Alzheimer's, patients suffer from apraxia, or the loss of learned motor skills. They can also become severely disoriented.",
            "In late stage Alzheimer's, individuals lose awareness of their physical surroundings and location, and may have difficulty communicating and understanding.",
        ],
    },
    occipitalLobe: {
        name: "Occipital Lobe",
        func: `The occipital lobe is the brain's main visual processing center. It processes raw signals from the eyes, and distinguishes basic shapes and edges. Specialized areas are in charge of identifying colors, as well as depth perception.
        Other areas allow people to recognize faces and familiar objects.`,
        alzStages: [
            "",
            "In early stages of Alzheimer's disease, the occipital lobe is largely intact, being affected later than the temporal and parietal lobes.",
            "Later on, in the middle stages, depth perception can be severely weakened, which leads to a danger of falls, and patients may have trouble recognizing faces and objects. This is known as visual agnosia.",
            "Cortical shrinkage will eventually reach the occipital lobe, disrupting visual processing. Even if the eyes are healthy, signals can no longer be interpreted or understood.",
        ],
    },
    temporalLobe: {
        name: "Temporal Lobe",
        func: `The temporal lobe manages memory formation, language comprehension, and emotional processing. It houses the hippocampus, which forms, organizes, and temporarily holds new factual and event memories.
        It also helps with auditory processing, extracting information from sound, and comprehends language.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, the medial temporal lobe (including the hippocampus) is among the first areas affected, causing difficulty forming new memories, forgetting recent conversations, and trouble finding words.",
            "In middle stage Alzheimer's, damage spreads further through the temporal lobe, impairing language comprehension, semantic memory, and the ability to recognize familiar people or places.",
            "In late stage Alzheimer's, severe temporal lobe atrophy leads to profound loss of both recent and long-term memories, inability to understand or produce meaningful speech, and loss of recognition of close family members.",
        ],
    },
    cingulateGyrus: {
        name: "Cingulate Gyrus",
        func: `The cingulate gyrus processes emotions, regulates behavior and attention, and links emotional responses to memories. Its posterior region is also part of the default mode network, supporting memory retrieval and self-referential thought.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, the posterior cingulate cortex shows reduced metabolic activity and early amyloid buildup, contributing to subtle lapses in attention, apathy, and difficulty with memory retrieval.",
            "In middle stage Alzheimer's, progressive degeneration in the cingulate gyrus worsens emotional regulation, leading to mood swings, anxiety, irritability, and reduced motivation.",
            "In late stage Alzheimer's, extensive damage disrupts emotional processing and awareness, often resulting in severe apathy, agitation, or inability to regulate emotional responses.",
        ],
    },
    cerebellum: {
        name: "Cerebellum",
        func: `The cerebellum coordinates voluntary muscle movements, balance, posture, and motor learning, ensuring smooth and precise physical actions.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, the cerebellum is generally spared, so balance and basic motor coordination remain largely intact.",
            "In middle stage Alzheimer's, the cerebellum remains relatively preserved compared to the cerebral cortex, though subtle changes in coordination, gait, or fine motor control may begin to appear.",
            "In late stage Alzheimer's, widespread brain atrophy can affect cerebellar function, contributing to poor balance, an unsteady gait, and an increased risk of falls.",
        ],
    },
    locusCoeruleus: {
        name: "Locus Coeruleus",
        func: `Located in the brainstem, the locus coeruleus is the brain's primary source of norepinephrine. It regulates arousal, attention, stress responses, and sleep-wake cycles.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, the locus coeruleus is one of the very first regions to accumulate tau pathology, contributing to early sleep disturbances, heightened anxiety, and subtle lapses in attention.",
            "In middle stage Alzheimer's, progressive loss of norepinephrine-producing neurons worsens attention deficits, disrupts sleep-wake cycles, and accelerates cognitive decline.",
            "In late stage Alzheimer's, severe degeneration of the locus coeruleus leads to profound disruption of arousal and sleep-wake regulation, along with diminished responsiveness.",
        ],
    },
};

// Text positions and leader lines use the diagram's viewBox.
const labels = {
    frontalLobe: [4, 50, 34, 65, 142, 123],
    parietalLobe: [625, 50, 591, 65, 466, 113],
    occipitalLobe: [688, 175, 654, 224, 539, 215],
    temporalLobe: [14, 407, 67, 369, 276, 364],
    cingulateGyrus: [-59, 190, -27, 240, 143, 204],
    cerebellum: [633, 458, 603, 429, 532, 400],
    locusCoeruleus: [211, 488, 269, 453, 379, 316],
};

const stage = new URLSearchParams(location.search).get("stage");
const selectedStage = ["1", "2", "3"].includes(stage) ? stage : "0";
const detail = document.querySelector(".detail");

if (detail) {
    const region = regions[document.body.dataset.region];
    detail.querySelector("p").textContent = region.func;
    if (selectedStage !== "0") {
        document.querySelector(".back").href += "?stage=" + selectedStage;
    }
    const list = detail.querySelector("ol");
    ["Early", "Middle", "Late"].forEach((name, index) => {
        const item = document.createElement("li");
        if (String(index + 1) === selectedStage) {
            item.setAttribute("aria-current", "step");
        }
        item.innerHTML = `<h3>${name} stage</h3><p>${region.alzStages[index + 1]}</p>`;
        list.append(item);
    });
} else {
    setupAtlas();
}

function setupAtlas() {
    const container = document.getElementById("container");
    const list = document.getElementById("region-list");
    const stages = document.querySelector(".stages");
    const hint = document.getElementById("hint");
    const stageNames = ["Healthy", "Early", "Middle", "Late"];
    let current = selectedStage;
    const tooltip = document.getElementById("tooltip");
    const [title, description, stageName, effect] = tooltip.children;
    const canHover = matchMedia("(hover: hover) and (min-width: 901px)");

    container.innerHTML = brainSvg;
    const svg = container.querySelector("svg");

    function preview(id) {
        if (!canHover.matches) return;
        tooltip.dataset.region = id;
        title.textContent = regions[id].name;
        description.textContent = regions[id].func;
        stageName.textContent = stageNames[current] + " stage of Alzheimer’s";
        stageName.hidden = current === "0";
        effect.textContent = regions[id].alzStages[current];
        tooltip.hidden = false;
    }

    for (const [id, [x, y, startX, startY, cx, cy]] of Object.entries(labels)) {
        const name = regions[id].name;
        const shape = document.getElementById(id);
        const item = document.createElement("li");
        item.dataset.region = id;
        item.innerHTML = `<a href="details/${id}.html">${name}</a>`;
        list.append(item);

        const label = document.createElementNS(svg.namespaceURI, "g");
        const words = ["cingulateGyrus", "occipitalLobe"].includes(id)
            ? name.split(" ")
            : [name];
        label.innerHTML = `
            <text x="${x}" y="${y}">${words[0]}<tspan x="${x}" dy="1em">${words[1] || ""}</tspan></text>
            <path d="M${startX} ${startY} L${cx} ${cy}"/>
            <circle cx="${cx}" cy="${cy}" r="5"/>
        `;
        svg.append(label);

        function highlight(active) {
            shape.classList.toggle("active", active);
            label.classList.toggle("active", active);
            item.classList.toggle("active", active);
        }

        item.addEventListener("mouseenter", () => highlight(true));
        item.addEventListener("mouseleave", () => highlight(false));
        item.addEventListener("focusin", () => highlight(true));
        item.addEventListener("focusout", () => highlight(false));
        for (const target of [shape, label]) {
            target.addEventListener("click", () => item.querySelector("a").click());
            target.addEventListener("mouseenter", () => {
                highlight(true);
                preview(id);
            });
            target.addEventListener("mouseleave", () => {
                highlight(false);
                tooltip.hidden = true;
            });
        }
    }

    function updateStage() {
        current = stages.querySelector(":checked").value;
        const query = current === "0" ? "" : "?stage=" + current;
        for (const link of list.querySelectorAll("a")) {
            link.search = query;
        }
        hint.textContent = current === "0"
            ? "Select a region to explore its function."
            : `Select a region to see how ${stageNames[current].toLowerCase()}-stage Alzheimer’s affects it.`;
        tooltip.hidden = true;
    }

    stages.querySelector(`[value="${selectedStage}"]`).checked = true;
    stages.addEventListener("change", updateStage);
    window.addEventListener("pageshow", updateStage);
    updateStage();
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") tooltip.hidden = true;
    });
}
