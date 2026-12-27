let globalDropdownStateNum = 0;
const tooltip = document.getElementById("tooltip");
const ttName = document.getElementById("tt-name");
const ttFunction = document.getElementById("tt-function");
const ttEffect = document.getElementById("tt-alzheimereffectstate");
const opthr = document.getElementById("optionalHR");
const skibidi = {
    frontalLobe: {
        name: "Frontal Lobe",
        func: `The Frontal Lobe is responsible for executive function, which includes planning and organization, as well as voluntary 
        movement. It also controls personality and social skills.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, executive function for complex tasks like paying bills or following multi-step instructions declines. Working memory becomes weaker.",
            "In middle stage Alzheimer's, the ability to make safe decisions, such as choosing appropriate clothing, become strongly impaired. Personality and social behavior changes drastically.",
            "In late stage Alzheimer's, patients often lose the ablity to speak or move voluntarily, and totally lose executive function.s",
        ],
    },
    parietalLobe: {
        name: "Parietal Lobe",
        func: `The parietal lobe processes sensory information, spatial awareness, and learned motor skills. It allows for spatial navigation
        as well as reading, writing, and mathematics.`,
        alzStages: [
            "",
            "In early stage Alzheimer's, patients experience trouble navigating and working with numbers. They may struggle to find their way even in familiar spaces.",
            "In middle stage Alzheimer's, patients suffer from apraxia, or the loss of learned motor skills. They can also become severley disoriented.",
            "In late stage Alzheimer's, invdividuals lose awareness of their phyiscal surroundings and location, and may have difficulty communicating and understanding.",
        ],
    },
    occipitalLobe: {
        name: "Occipital Lobe",
        func: `The occipital lobe is the brain's main visual processing center. It processes raw signals from the eyes, and distinguishes basic shapes and edges. Specialized areas are in charge of identifying colors, as well as depth perception.
        Other areas allow people to recognize faces and familiar objects.`,
        alzStages: [
            "",
            "In early stages of Alzheimer's disease, the occipital lobe is largely intact, being affected later than the temporal and parietal lobes.",
            "Later on, in the middle stages, depth perception can be severley weakened, which leads to a danger of falls, and patients may have trouble recognizing faces and objects. This is known as visual agnosia.",
            "Cortical shrinkage will eventual reach the occipital lobe, disrupting visual processing. Even if the eyes are healthy, signals can no longer be interpreted or understood.",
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
const brainStageData = {
    0: {
        main: "Healthy PH", //ensure default value matches this!
        bl: [
            "ph healthy 1",
            "ph healthy 2",
            "ph healthy 3",
            "ph healthy 4",
            "ph healthy 5",
        ],
    },
    1: {
        main: "Early Alzheimer's PH", //ensure default value matches this!
        bl: ["ph ea 1", "ph eah 2", "ph ea 3", "ph ea 4", "ph ea 5"],
    },
    2: {
        main: "Middle Alzheimer's PH", //ensure default value matches this!
        bl: ["ph ma 1", "ph ma 2", "ph ma 3", "ph ma 4", "ph ma 5"],
    },
    3: {
        main: "Late Alzheimer's PH", //ensure default value matches this!
        bl: ["ph la 1", "ph la 2", "ph la 3", "ph la 4", "ph la 5"],
    },
};
document.getElementById("container").innerHTML = brainSvg;
document.querySelectorAll(".region").forEach((region) => {
    console.log("found a region!");
    region.addEventListener("mouseenter", () => {
        console.log("mouse enterED!", region.id);
        ttName.textContent = skibidi[region.id].name;
        ttFunction.textContent = skibidi[region.id].func;
        ttEffect.textContent =
            skibidi[region.id].alzStages[globalDropdownStateNum];
        tooltip.classList.remove("hidden");
        if (globalDropdownStateNum > 0) {
            opthr.classList.remove("hidden");
        }
    });
    region.addEventListener("click", (e) => {
        console.log("clicked upon", e.target.id);
        window.location.href = `./details/${e.target.id}.html`;
    });
    region.addEventListener("mousemove", (e) => {
        // Keep tooltip offset from the cursor
        tooltip.style.left = `${e.clientX + 15}px`;
        tooltip.style.top = `${e.clientY + 15}px`;
    });

    region.addEventListener("mouseleave", () => {
        tooltip.classList.add("hidden");
        if (globalDropdownStateNum == 0) {
            opthr.classList.add("hidden");
        }
    });
});
const selector = document.getElementById("color-select");
const main = document.getElementById("main");
const lis = document.querySelectorAll(".factsli");
const stateTt = document.getElementById("tt-alzheimereffectstate");
console.log("Fact lis", lis);
selector.addEventListener("change", (e) => {
    //console.log("global dropdown state:", globalDropdownStateNum);

    globalDropdownStateNum = e.target.value;
    if (globalDropdownStateNum == 0) {
        opthr.classList.add("hidden");
    }
    let temp = 0;
    console.log("current numeral index thingy", e.target.value);
    main.textContent = brainStageData[e.target.value].main;
    lis.forEach((li) => {
        li.textContent = brainStageData[e.target.value].bl[temp];
        temp++;
    });
});
