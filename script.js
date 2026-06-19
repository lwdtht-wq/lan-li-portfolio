const translations = {
  en: {
    brand: "LAN LI",
    "nav.projects": "Projects",
    "nav.practice": "Practice",
    "nav.films": "Films",
    "nav.about": "About",
    "nav.contact": "Contact",
    "hero.kicker": "DESIGN RESEARCH / VISUAL SYSTEMS / SPECULATIVE INTERACTION",
    "hero.title": "LAN LI",
    "hero.copy":
      "Human-centred designer and visual storyteller working across UX research, healthcare design, service systems, interaction concepts, and experimental image-making.",
    "hero.primary": "View Projects",
    "hero.secondary": "Explore Practice",
    "hero.note1": "2022 - 2026",
    "hero.note2": "Human-Centred Design",
    "hero.note3": "Visual Storytelling",
    intro:
      "Currently pursuing a Master of Human-Centred Design at SUTD, with a background in public art, visual communication, interactive media, and visual storytelling.",
    "projects.label": "Project Index",
    "projects.note": "Research, interaction, visual systems, and moving image",
    "projects.heading": "Selected works exploring care, technology, speculative systems, and visual communication.",
    "practice.label": "Practice Index",
    "practice.note": "Filter by portfolio direction",
    "practice.heading": "Browse the work by what it demonstrates.",
    "filter.all": "All",
    "filter.research": "Research",
    "filter.interaction": "Interaction",
    "filter.visual": "Visual Systems",
    "filter.moving": "Moving Image",
    "films.label": "Moving Image",
    "films.note": "Video-led documentation and narrative work",
    "films.heading": "Video-led projects, experimental motion, and visual storytelling.",
    "biokin.meta": "01 / Speculative Research / External Site",
    "biokin.metaShort": "Speculative Design / 2025-2026",
    "biokin.title": "Bio-Kin: Doomsday Vaccine",
    "biokin.desc":
      "A speculative research prototype about designed lifeforms, care relationships, and technological dependency.",
    "air.meta": "02 / Wearable Interaction",
    "air.metaShort": "Wearable Interaction / 2025",
    "air.title": "Air-Focus Glove",
    "air.desc": "A multi-sensory wearable concept for ADHD support.",
    "air.long":
      "A wearable support concept combining user research, object prototyping, tactile feedback, and a companion dashboard.",
    "air.overviewTitle": "A tactile wearable for attention, breath, and self-regulation.",
    "air.overviewBody":
      "Air-Focus Glove explores how soft pressure and wearable feedback can support ADHD users during moments of stress, task initiation, and attention drift. The project connects research, concept screening, physical prototyping, and app interface design into a low-burden support system.",
    "air.role": "UX research, concept development, wearable prototyping, Arduino testing, interface design",
    "air.media": "Wearable prototype, tactile feedback, Arduino, mobile app, user manual",
    "air.backgroundLabel": "Inspiration & Background",
    "air.backgroundTitle": "A calm intervention that enters before overwhelm takes over.",
    "air.backgroundBody":
      "The project began from the problem that many ADHD support tools remain reactive, overwhelming, or disconnected from daily life. Air-Focus reframes support as a gentle bodily cue, using an inflatable palm pocket and soft glove structure to help users notice stress, return to breathing, and continue the task without a heavy interface burden.",
    "air.researchLabel": "Research",
    "air.researchTitle": "Mental health stigma and ADHD prevalence shaped the design problem.",
    "air.researchBody":
      "Early research looked at youth mental health stigma in Singapore and compared ADHD prevalence across global and local contexts. These findings framed the need for support that feels approachable, private, and easy to integrate into daily routines.",
    "air.interviewLabel": "User Interviews",
    "air.interviewTitle": "Users need support that is low-burden and non-judgmental.",
    "air.interviewBody":
      "Interview findings highlighted common struggles with task initiation, sustained attention, and emotional fluctuation. Users wanted tools that step in at the right moment without adding extra cognitive load.",
    "air.insightsLabel": "Market Gap & Key Insights",
    "air.insightsTitle": "The opportunity sits between proactive help and seamless integration.",
    "air.insightsBody":
      "The gap analysis compared isolated tactile tools, wearable monitors, and app-based support. Ethnography showed that fragmented work and high cognitive effort often push users away from tools, so the clearest opportunity was a proactive, discreet system integrated into daily routines.",
    "air.insight1": "ADHD users struggle most with starting tasks.",
    "air.insight2": "Emotions strongly affect focus and drive procrastination.",
    "air.insight3": "Tools must be low-effort and low-cognitive-load.",
    "air.insight4": "Tactile cues can work better than visual reminders.",
    "air.screeningLabel": "Concept Screening",
    "air.screeningTitle": "Air-Focus emerged from comparing feasibility, usefulness, and usability.",
    "air.screeningBody":
      "Several concepts were screened for handling, readability, dose accuracy, durability, manufacturability, and portability. The glove direction remained promising because it combined direct bodily feedback with a compact wearable form.",
    "air.storyLabel": "Story Board",
    "air.storyTitle": "A stress moment becomes a tactile breathing loop.",
    "air.storyBody":
      "The storyboard explains the intended interaction sequence: the body senses discomfort, the wearable detects change, the air pocket inflates, the user squeezes it, and tactile feedback helps restore steadier focus.",
    "air.story1": "In a moment of rising stress, the body first senses discomfort.",
    "air.story2": "The wrist device detects changes in heart rate.",
    "air.story3": "Its soft air pocket begins to gently inflate.",
    "air.story4": "The user squeezes the air pocket, transforming tension into tactile motion.",
    "air.story5": "Tactile feedback restores steady breathing.",
    "air.story6": "Breathing returns to normal, and the user can continue their task.",
    "air.processLabel": "Making Process",
    "air.processTitle": "Testing the form, material, fabric, and sensor logic together.",
    "air.processBody":
      "The making process moved from inspiration collection and sketch iteration into form testing, material testing, fabric testing, functional testing, and final integration with the Arduino system.",
    "air.productLabel": "Product Display",
    "air.productTitle": "The prototype combines sensing, soft air pressure, and wearable comfort.",
    "air.productBody":
      "The final prototype includes a palm air-bladder, tubing, soft wrist sleeve, Arduino control board, and dual micro air pumps. The object turns abstract emotional changes into a small, graspable pressure cue.",
    "air.outcomeLabel": "Outcome",
    "air.outcomeTitle": "A glove system supported by instructions and a companion app.",
    "air.outcomeBody":
      "The outcome includes a user manual for wearing and using the glove, plus a health dashboard for check-ins, focus sessions, time visualization, device management, and emotional progress tracking.",
    "air.manual": "User manual",
    "eldercare.metaShort": "Healthcare System / 2026",
    "eldercare.title": "ElderCare Plain-Language AI",
    "eldercare.long":
      "A multi-touchpoint care system that translates complex medical instructions into clear daily actions for older adults and caregivers.",
    "eldercare.overviewTitle": "Turning medical language into a connected routine of care.",
    "eldercare.overviewBody":
      "ElderCare is a coordinated healthcare support system for older adults managing chronic conditions. It connects a doctor workspace, caregiver app, home dashboard, and medication device. AI restructures approved medical instructions into plain-language tasks, while completion data returns to caregivers and clinicians.",
    "eldercare.role": "Service design, system architecture, UX/UI design, AI workflow, physical product concept, functional prototyping",
    "eldercare.media": "Multi-end web apps, plain-language AI, medication reminder device, healthcare dashboard",
    "eldercare.systemLabel": "System Logic",
    "eldercare.systemTitle": "A closed feedback loop connects instructions, action, and follow-up.",
    "eldercare.systemBody":
      "The system begins with a clinician’s original order. AI converts it into plain-language, action-oriented instructions for human review. Approved tasks are synchronized across the caregiver app, home dashboard, and smart pillbox. Adherence records then return to the care network to support follow-up decisions.",
    "eldercare.touchpointsLabel": "Four Connected Touchpoints",
    "eldercare.touchpointsTitle": "Each interface carries only the information its user needs.",
    "eldercare.touchpointsBody":
      "The doctor publishes and reviews care instructions; the caregiver manages tasks and uncertainties; the home display makes today’s plan visible; and the medication device reduces the older adult’s interaction to a clear prompt and two simple actions.",
    "eldercare.doctorTitle": "Doctor Workspace",
    "eldercare.guardianTitle": "Caregiver App",
    "eldercare.dashboardTitle": "Home Dashboard",
    "eldercare.deviceTitle": "Medication Device",
    "eldercare.openPrototype": "Open Prototype",
    "eldercare.aiLabel": "Plain-Language AI",
    "eldercare.aiTitle": "AI restructures instructions; it does not replace clinical judgment.",
    "eldercare.aiBody":
      "Uploaded prescriptions and medical orders are converted into medication, dosage, time, follow-up, and refill tasks. Uncertain information is explicitly surfaced for human confirmation, keeping the system useful without presenting generated content as medical advice.",
    "eldercare.productLabel": "Physical Product",
    "eldercare.productTitle": "A calm weekly organizer designed for recognition rather than navigation.",
    "eldercare.productBody":
      "The physical concept combines a weekly medication organizer, a large at-a-glance display, color-coded time periods, audio reminders, and a detachable mini pod. Its form reduces phone dependence and places care information in a familiar household context.",
    "eternal.meta": "03 / Moving Image",
    "eternal.metaShort": "Moving Image / 2023-2024",
    "eternal.title": "Eternal Bonds",
    "eternal.desc": "Experimental video and symbolic visual storytelling.",
    "eternal.long":
      "A symbolic video work using Chinese landscape composition, character studies, and 2D plus 3D scene construction.",
    "eternal.overviewTitle": "A visual narrative about relation, devotion, and transformation.",
    "eternal.overviewBody":
      "Eternal Bonds explores the symbolic relationship between gods and humanity through experimental moving image. The project moves from inspiration research and relationship mapping into character design, storyboard rhythm, and final video composition.",
    "eternal.role": "Research, character design, storyboard, scene design, video editing",
    "eternal.media": "2D drawing, 3D scene construction, experimental video",
    "eternal.researchLabel": "Research",
    "eternal.researchTitle": "Inspiration, interviews, and relationship mapping.",
    "eternal.researchBody":
      "The early research frames the emotional and symbolic relationship behind the film, collecting references and narrative directions before translating them into visual language.",
    "eternal.characterLabel": "Character Design",
    "eternal.characterTitle": "Character studies as symbolic carriers.",
    "eternal.characterBody":
      "Character design becomes a way to hold metaphor, gesture, and emotional tone. The forms connect natural imagery, transformation, and the tension between human and divine presence.",
    "eternal.finalLabel": "Final Edition",
    "eternal.finalTitle": "Final composition and visual synthesis.",
    "eternal.finalBody":
      "The final edition brings together the symbolic figure, glowing orbs, landscape texture, and futuristic city fragments into a complete moving-image world.",
    "eternal.storyboardLabel": "Storyboard",
    "eternal.storyboardTitle": "Sequential rhythm for the moving image.",
    "eternal.storyboardBody":
      "The storyboard organizes the film's visual progression, defining shot order, atmosphere, and the narrative rhythm between symbolic scenes.",
    "eternal.outcomeLabel": "Outcome",
    "eternal.outcomeTitle": "Final scenes and interface fragments.",
    "eternal.outcomeBody":
      "The outcome frames show the final atmosphere of the moving image, shifting between glowing deity scenes, hand-drawn landscape language, interface fragments, and the cyberworld city.",
    "focus.meta": "04 / Interaction",
    "focus.metaShort": "AR Game Concept / 2024",
    "focus.title": "Focus Island",
    "focus.long":
      "An AR game concept for children with ADHD, using island scenes and progression logic to support focus and task organization.",
    "focus.overviewTitle": "An AR reward system for focus, routine, and self-management.",
    "focus.overviewBody":
      "Focus Island turns daily tasks into a gentle progression game. Children complete time-based tasks, receive character cards, scan them through AR, and unlock islands that make progress visible and playful.",
    "focus.role": "Research, game design, character design, storyboard, Unity prototype",
    "focus.media": "AR interaction, 2D animation, Unity, Vuforia, 3D island scenes",
    "focus.inspirationLabel": "Inspiration & Background",
    "focus.inspirationTitle": "Designing around attention, emotion, and everyday task pressure.",
    "focus.inspirationBody":
      "The project began from common ADHD experiences: difficulty sustaining attention, impulsive decisions, emotional fluctuation, and forgetting important tasks. Background research frames ADHD as a neurodevelopmental condition that can affect learning, routines, social life, and confidence, so the concept focuses on structured support rather than punishment.",
    "focus.researchLabel": "Research",
    "focus.researchTitle": "Symptoms, causes, interviews, and design opportunities.",
    "focus.researchBody":
      "Research mapped genetic, environmental, brain-function, and psychosocial factors, then compared user needs across age groups. The design direction became task breakdown, emotional regulation, positive reinforcement, and parent-supported progress.",
    "focus.dataLabel": "Specific Data",
    "focus.dataTitle": "Data points that shaped the design problem.",
    "focus.dataBody":
      "The data frames untreated ADHD as a long-term support issue, not just a short attention problem. It informed the need for visible progress, immediate feedback, and a reward system that can be used with caregivers.",
    "focus.sketchLabel": "Sketch",
    "focus.sketchTitle": "From task metaphors to island worldbuilding.",
    "focus.sketchBody":
      "Sketches translated the concept into temple repair, character emotion states, and a final island map. The island structure makes growth feel spatial: each completed task reveals another part of the world.",
    "focus.storyboardLabel": "Storyboard",
    "focus.storyboardTitle": "Task completion becomes a sequence of reward and discovery.",
    "focus.storyboardBody":
      "The storyboard follows the core loop: finish a task, receive a character card, scan it, trigger character animation, reveal the corresponding island, and build a sense of achievement.",
    "focus.experimentLabel": "Experiment",
    "focus.experimentTitle": "Testing AR tracking and Unity scene construction.",
    "focus.experimentBody":
      "Experiments used Unity and Vuforia to connect physical cards with virtual scenes. The prototype tests target recognition, object display, camera switching, and the transition between card reward and island reveal.",
    "focus.gameLabel": "Game Design",
    "focus.gameTitle": "Cards, islands, and staged world unlocking.",
    "focus.gameBody":
      "Each character card corresponds to a themed island. Completing tasks rewards cards, and scanning the cards activates AR character animations that gradually unlock Dreamy Town, Soda Town, Forest of Trees, Snowy Village, and the central tower.",
    "focus.animationLabel": "Character Animation",
    "focus.animationTitle": "Small transformations as emotional rewards.",
    "focus.animationBody":
      "The character animations turn progress into a visible moment of delight. Each creature shifts, grows, or reacts after a task milestone, making the reward feel alive instead of abstract.",
    "focus.codingLabel": "Coding",
    "focus.codingTitle": "Prototype scripts for interaction logic.",
    "focus.codingBody":
      "The code tests target detection, object scaling, light feedback, rotation, and camera switching. These scripts connect the reward loop with the AR scene behavior.",
    "focus.flowLabel": "Flowchart",
    "focus.flowTitle": "Progress logic with reward, reset, and recovery.",
    "focus.flowBody":
      "The flowchart defines how a time-based task leads to card rewards, AR scanning, island unlocking, and success. If a task is missed, the system steps back instead of simply ending, keeping the loop structured and recoverable.",
    "focus.outcomeLabel": "Outcome",
    "focus.outcomeTitle": "AR card rewards and unlocked island scenes.",
    "focus.outcomeBody":
      "The final outcome shows character cards, cloud-covered starting states, and the revealed island world. The system uses playful discovery to help children stay engaged with homework, routine tasks, and self-management.",
    "whispers.meta": "05 / Visual System",
    "whispers.metaShort": "Visual System / 2024",
    "whispers.title": "Whispers of the Outlier Wanderer",
    "whispers.long":
      "A visual campaign and experimental typography system inspired by outsider journeys, ambiguity, and empathy.",
    "whispers.overviewTitle": "A visual identity for outsiders, routes, and quiet resistance.",
    "whispers.overviewBody":
      "Inspired by Into the Wild, Whispers of the Outlier Wanderer translates outsider journeys into a route-based visual system. The project develops map research, experimental typography, posters, advertising, and an app concept for a community of wanderers.",
    "whispers.role": "Research, visual identity, type design, poster design, app concept",
    "whispers.media": "Experimental typography, campaign design, interface concept",
    "whispers.inspirationLabel": "Inspiration & Background",
    "whispers.inspirationTitle": "From wilderness stories to outsider belonging.",
    "whispers.inspirationBody":
      "The project began with the story of Christopher McCandless and people who step away from familiar systems to search for freedom, authenticity, and solitude. Rather than treating outsiders as distant figures, the visual system frames their routes as traces of emotional movement and self-identification.",
    "whispers.mapLabel": "Journey Map",
    "whispers.mapTitle": "Mapping the route as visual evidence.",
    "whispers.mapBody":
      "The journey map collects locations connected to Christopher Johnson McCandless and uses satellite textures as source material for the later type system. Each map becomes both a place record and a potential letterform path.",
    "whispers.interviewLabel": "Interview",
    "whispers.interviewTitle": "Listening to solitude, nature, and social fatigue.",
    "whispers.interviewBody":
      "Interview fragments reveal why people are drawn to quiet places: nature feels easier than social performance, solitary walks offer comfort, and the unknown landscape invites curiosity.",
    "whispers.conceptLabel": "Concept & Visual Element",
    "whispers.conceptTitle": "Turning travelled routes into a narrative type system.",
    "whispers.conceptBody":
      "The concept combines map textures, route lines, and hand-drawn transformations. Letters become narrative tools that carry struggle, courage, ambiguity, and the search for belonging.",
    "whispers.fontLabel": "Font Design",
    "whispers.fontTitle": "A 26-letter alphabet shaped by route traces.",
    "whispers.fontBody":
      "The final 2D alphabet keeps the irregular energy of walking paths and map contours. Each letter carries a different pressure, bend, and directional gesture.",
    "whispers.font3dLabel": "3D Font",
    "whispers.font3dTitle": "Dimensional letters as carved traces.",
    "whispers.font3dBody":
      "The 3D version gives the alphabet a heavier material presence, turning drawn routes into sculptural marks that can sit inside posters, installations, and exhibition spaces.",
    "whispers.postersLabel": "Posters",
    "whispers.postersTitle": "Poster compositions for silent rebellion.",
    "whispers.postersBody":
      "The posters combine the experimental alphabet with satellite textures and atmospheric landscape imagery, using phrases such as “Outsider steps always lead to unknown” to carry the campaign voice.",
    "whispers.adLabel": "Advertising",
    "whispers.adTitle": "Campaign applications across social media and exhibition space.",
    "whispers.adBody":
      "The advertising system extends the posters into Instagram-style promotion and large-scale projection environments, imagining the identity as an immersive public encounter.",
    "whispers.appLabel": "App Design",
    "whispers.appTitle": "Outlister as a route-sharing community.",
    "whispers.appBody":
      "The app concept expands the visual system into a digital community for route discovery, location sharing, profile exchange, message updates, journey progress, and place-based storytelling.",
    "micro.meta": "06 / Worldbuilding",
    "micro.metaShort": "Worldbuilding / 2023",
    "micro.title": "Microscale Wonders",
    "micro.long":
      "A game-style PV concept built from microorganism research, hand-drawn environments, character sketches, and speculative scenes.",
    "micro.overviewTitle": "A hand-drawn microbial world built as a game PV.",
    "micro.overviewBody":
      "Microscale Wonders imagines microorganisms as connected working communities. The project translates research on decomposition, microbial matter, and human perception into a playful visual world with characters, environments, and a short moving-image outcome.",
    "micro.role": "Research, concept development, character design, scene design, video editing",
    "micro.media": "2D drawing, game PV, microorganism worldbuilding, experimental moving image",
    "micro.inspirationLabel": "Inspiration & Background",
    "micro.inspirationTitle": "From decomposition to a hidden working community.",
    "micro.inspirationBody":
      "The project began with the idea of the body returning to nature after death. Instead of treating decomposition as disappearance, the work frames microorganisms as active agents that break down matter, reconnect organic life, and form an invisible community beneath the human world.",
    "micro.researchLabel": "Research",
    "micro.researchTitle": "Human perception, microbial timelines, and matter cycles.",
    "micro.researchBody":
      "Interviews showed that many people know little about microbes, or prefer not to think about them. The research connects decomposition, the birth of matter on earth, and human-centred habits, then uses these findings to build a more approachable visual entry into the microbial world.",
    "micro.conceptionLabel": "Conception",
    "micro.conceptionTitle": "Turning microorganism types into spatial communities.",
    "micro.conceptionBody":
      "The concept separates microorganisms into distinctive environments and behaviours. Growth speed, distribution range, surface area, and reproduction become visual cues for building each community's shape, scale, colour, and atmosphere.",
    "micro.graphicLabel": "Graphic Design",
    "micro.graphicTitle": "Storyboard sketches and scenario refinement.",
    "micro.graphicBody":
      "The graphic design process moves from line-based storyboard sketches into refined environments. Each scene corresponds to a microorganism type, allowing the player to move through different microbial spaces as if travelling across a connected map.",
    "micro.characterLabel": "Character Design",
    "micro.characterTitle": "Microorganisms as memorable game characters.",
    "micro.characterBody":
      "Characters translate microscopic forms into approachable figures. Gas, fungi, bacteriophage, viral bodies, viruses, and actinomycetes are simplified into distinct silhouettes so that the microbial communities feel lively and easy to recognize.",
    "micro.filmTitle": "Video documentation and final PV atmosphere.",
    "micro.outcomeLabel": "Outcome",
    "micro.outcomeTitle": "Virus that infects bacteria.",
    "micro.outcomeBody":
      "The final visual sequence uses loading screens, map scenes, and detailed microbial environments to suggest a larger interactive world. The project points toward a future game experience where players can explore the relationships between microbial communities more deeply.",
    "workflow.meta": "07 / Research Poster",
    "workflow.metaShort": "Research Poster / 2025",
    "workflow.title": "Workflow Evaluation",
    "workflow.long":
      "A structured comparison of early-stage character animation workflows, methodology, data analysis, and limitations.",
    "workflow.overviewTitle": "Evaluating AI-assisted workflows in animation production.",
    "workflow.overviewBody":
      "This project studies how AI assistance changes the production process for beginner Live2D character animation. It compares a manual workflow with an AI-assisted workflow, focusing on time, perceived effort, output quality, structural stability, and user checking behaviour.",
    "workflow.role": "Research design, workflow analysis, experiment design, data visualization, poster system",
    "workflow.media": "Research poster, Live2D workflow study, data analysis, comparative evaluation",
    "workflow.backgroundLabel": "Inspiration & Background",
    "workflow.backgroundTitle": "AI can reduce repetitive effort, but it also changes where creative control happens.",
    "workflow.backgroundBody":
      "The project began from the tension between production efficiency and animation quality. AI-assisted tools can speed up early tasks such as slicing and segmentation, but animation workflows still depend on human judgment, layer organization, rigging checks, and creative consistency. This research asks how AI support should be integrated without weakening control over the final character.",
    "workflow.researchLabel": "Research Process",
    "workflow.researchTitle": "Mapping the research problem, aim, questions, and hypotheses.",
    "workflow.researchBody":
      "The research process defines a structured AI-human collaborative workflow for animation production, then tests how automation affects time, cognitive effort, output stability, and checking behaviour across different production stages.",
    "workflow.methodologyLabel": "Methodology Design",
    "workflow.methodologyTitle": "Preparing a controlled character asset for comparison.",
    "workflow.methodologyBody":
      "The study uses a prepared character artwork with separated visual components. This keeps the input stable while allowing the two participant groups to complete comparable slicing, cleanup, rigging, and face-tracking tasks.",
    "workflow.methodLabel": "Method",
    "workflow.methodTitle": "Manual and AI-assisted workflows were compared through parallel task paths.",
    "workflow.methodBody":
      "The manual group completed slicing and rigging by hand using common creative software. The AI-assisted group used SeeThrough for faster slicing and assisted rigging, then completed cleanup and testing in Live2D Cubism.",
    "workflow.developmentLabel": "Method Development Process",
    "workflow.developmentTitle": "Prior studies shaped the controlled experiment design.",
    "workflow.developmentBody":
      "Existing studies informed the task-based comparison, layer-level controllability, and efficiency perspective. The final design focuses on beginners and adds behavioural measures beyond self-report.",
    "workflow.experimentLabel": "Experiment Workflow",
    "workflow.experimentTitle": "A ten-step production pipeline was used for both conditions.",
    "workflow.experimentBody":
      "The experiment follows a complete Live2D character pipeline, from concept sketching and final artwork to layer separation, cleanup, rigging, motion testing, and model export. The controlled condition makes stage-by-stage comparison possible.",
    "workflow.measuresLabel": "Measures",
    "workflow.measuresTitle": "Efficiency, effort redistribution, quality, and behaviour were measured together.",
    "workflow.measuresBody":
      "The study combines time logs, surveys, output analysis, screen recording, and observation. This allows the research to compare not only speed, but also where participants struggle, how much checking is required, and whether outputs remain structurally stable.",
    "workflow.comparisonLabel": "Comparison Workflow",
    "workflow.comparisonTitle": "The two paths share the same pipeline but differ at the AI-supported stages.",
    "workflow.comparisonBody":
      "Both groups start from the same input. The key difference is that AI assistance enters during slicing and rigging, helping reduce manual effort while still requiring human correction, cleanup, and output checking.",
    "workflow.storyLabel": "Storyboard & Impact Model",
    "workflow.storyTitle": "Manual work is stable but slow; AI work is fast but needs careful correction.",
    "workflow.storyBody":
      "The storyboard frames two user experiences: the manual path is slower and more precise, while the AI-assisted path can quickly generate results but may create messy layers and additional cleanup. The impact model links these behaviours to accessibility, efficiency, output quality, and user autonomy.",
    "workflow.manualPath": "Manual Path",
    "workflow.aiPath": "AI-Assisted Path",
    "workflow.impactModel": "Final Impact Model",
    "workflow.dataLabel": "Data Analysis",
    "workflow.dataTitle": "AI reduced early production time, while cleanup and testing revealed new instability.",
    "workflow.dataBody":
      "Stage-by-stage data shows a large advantage for AI in slicing and a meaningful reduction in rigging time. Manual workflow remains stronger in cleanup and testing, where AI-generated inconsistencies require correction and extra checking.",
    "workflow.averageTitle": "Stage-by-Stage Average Comparison",
    "workflow.averageSubtitle": "Average time per stage across all characters (minutes)",
    "workflow.slicingTitle": "Slicing Time (min)",
    "workflow.slicingManual": "Manual: High precision with clear, controllable layer structures, but with higher time and labour costs.",
    "workflow.slicingAI": "AI: Around two minutes per character, but inconsistent naming, missing parts, empty layers, and incomplete separation require checking.",
    "workflow.cleanupTitle": "Layer Clean Up (min)",
    "workflow.cleanupManual": "Manual: Well-organised slicing requires almost no additional cleanup or modification.",
    "workflow.cleanupAI": "AI: More cleanup is needed to remove white edges, fix incorrect separation, check errors, and rename layers.",
    "workflow.riggingTitle": "Rigging Time (min)",
    "workflow.riggingManual": "Manual: Slower, but supports precise complex animation and produces more stable, natural results.",
    "workflow.riggingAI": "AI: Faster for basic models, with limitations in movement angles, detail quality, and output stability.",
    "workflow.testingTitle": "Face Tracking Testing (min)",
    "workflow.testingManual": "Manual: Consistent, predictable testing with stable and reliable results.",
    "workflow.testingAI": "AI: Additional validation is needed to verify tracking accuracy and correct unexpected behaviour.",
    "workflow.totalLabel": "Overall Total Time",
    "workflow.totalTitle": "The AI-assisted workflow reduced total production time overall.",
    "workflow.totalBody":
      "Across the measured characters, AI assistance lowered the combined production time, especially by compressing early slicing work. The result shows a clear time-saving potential, but the savings must be balanced against downstream checking and correction.",
    "workflow.surveyLabel": "Survey Results",
    "workflow.surveyTitle": "Participants preferred AI for speed and early-stage production, but manual work for stability.",
    "workflow.surveyBody":
      "Survey responses show strong preference for AI-assisted speed and reduced effort. At the same time, manual workflows were rated higher for output stability, showing that AI support is most valuable when paired with careful human verification.",
    "workflow.findingsLabel": "Findings",
    "workflow.findingsTitle": "AI assistance is strongest as a speed tool, not as a replacement for creative checking.",
    "workflow.findingsBody":
      "The findings support the efficiency value of AI-assisted slicing and early-stage production, while showing partial support for effort redistribution and quality trade-offs. The strongest conclusion is that AI works best as a controlled support layer inside a human-led pipeline.",
    "workflow.reflectionLabel": "Limitations, Future Directions, Conclusion",
    "workflow.reflectionTitle": "AI assistance should be designed as a controllable workflow partner.",
    "workflow.limitationsLabel": "Limitations",
    "workflow.limitationsBody":
      "The study used a controlled beginner-focused experiment, so the findings may not fully represent professional studio pipelines or long-term production habits. The task scope was also limited to selected Live2D stages, meaning broader creative decisions such as character direction, style judgment, and production management require further investigation.",
    "workflow.futureLabel": "Future Directions",
    "workflow.futureBody":
      "Future work can expand the study to more participants, more varied character styles, and longer production cycles. A useful next step would be to test hybrid interfaces that let users decide when AI intervenes, how much automation is applied, and where manual review is required before moving forward.",
    "workflow.conclusionLabel": "Conclusion",
    "workflow.conclusionBody":
      "The research suggests that AI-assisted animation workflows can significantly reduce time and effort in early production, but they also shift labour into cleanup, checking, and correction. The most reliable model is not full automation, but a structured AI-human workflow that protects creative control while reducing repetitive work.",
    "about.label": "Profile",
    "about.heading": "Human-centred design, UX research, and visual storytelling.",
    "about.body":
      "I am interested in UX research, healthcare design, service design, AI-supported workflows, digital product design, and motion/interaction design. My practice connects research preparation, observation, journey mapping, prototyping, interface studies, visual systems, and narrative-led communication.",
    "contact.label": "Contact",
    "contact.heading": "Open to thoughtful design, research, and visual storytelling opportunities.",
    "project.back": "Back to Projects",
    "project.overview": "Overview",
    "project.role": "Role",
    "project.media": "Media",
    "project.film": "Project Film",
    "project.filmHeading": "Video documentation of the concept, interaction logic, and final visual direction.",
    "project.visual": "Visual System",
    "project.visualHeading": "Key visual direction, typography, and campaign atmosphere.",
    "project.all": "All Projects",
    "project.next": "Next Project",
    "common.close": "Close",
  },
  zh: {
    brand: "李澜",
    "nav.projects": "项目",
    "nav.practice": "实践方向",
    "nav.films": "影像",
    "nav.about": "关于",
    "nav.contact": "联系",
    "hero.kicker": "设计研究 / 视觉系统 / 思辨交互",
    "hero.title": "李澜",
    "hero.copy": "人本设计与视觉叙事实践者，关注用户体验研究、医疗健康设计、服务系统、交互概念与实验性图像表达。",
    "hero.primary": "查看项目",
    "hero.secondary": "浏览方向",
    "hero.note1": "2022 - 2026",
    "hero.note2": "人本设计",
    "hero.note3": "视觉叙事",
    intro:
      "目前就读于新加坡科技设计大学（SUTD）人本设计硕士，具备公共艺术、视觉传达、交互媒体与视觉叙事背景。",
    "projects.label": "项目索引",
    "projects.note": "研究、交互、视觉系统与动态影像",
    "projects.heading": "围绕关怀、技术、思辨系统与视觉传达展开的精选作品。",
    "practice.label": "实践索引",
    "practice.note": "按作品能力方向筛选",
    "practice.heading": "根据作品所展示的能力来浏览。",
    "filter.all": "全部",
    "filter.research": "研究",
    "filter.interaction": "交互",
    "filter.visual": "视觉系统",
    "filter.moving": "动态影像",
    "films.label": "动态影像",
    "films.note": "视频叙事与项目记录",
    "films.heading": "以视频、实验动态与视觉叙事展开的项目。",
    "biokin.meta": "01 / 思辨研究 / 外部项目网页",
    "biokin.metaShort": "思辨设计 / 2025-2026",
    "biokin.title": "Bio-Kin：末日疫苗",
    "biokin.desc": "一个关于设计生命体、照护关系与技术依赖的思辨研究原型。",
    "air.meta": "02 / 可穿戴交互",
    "air.metaShort": "可穿戴交互 / 2025",
    "air.title": "Air-Focus 手套",
    "air.desc": "一个面向 ADHD 支持的多感官可穿戴概念。",
    "air.long": "一个结合用户研究、物件原型、触觉反馈与配套仪表板的可穿戴支持概念。",
    "air.overviewTitle": "面向注意力、呼吸与自我调节的触觉可穿戴装置。",
    "air.overviewBody":
      "Air-Focus 手套探索柔和压力与可穿戴反馈如何在压力、任务启动和注意力漂移时支持 ADHD 用户。项目将调研、概念筛选、实体原型与 app 界面设计连接成一个低负担的支持系统。",
    "air.role": "用户研究、概念发展、可穿戴原型、Arduino 测试、界面设计",
    "air.media": "可穿戴原型、触觉反馈、Arduino、移动端 app、用户手册",
    "air.backgroundLabel": "灵感与背景",
    "air.backgroundTitle": "在情绪过载之前介入的温和支持。",
    "air.backgroundBody":
      "项目起点来自一个问题：许多 ADHD 支持工具仍然偏向被动、负担较重，或与日常生活脱节。Air-Focus 将支持转化为身体层面的轻柔提示，通过掌心气囊和柔软手套结构，帮助用户觉察压力、回到呼吸，并在不增加界面负担的情况下继续完成任务。",
    "air.researchLabel": "调研",
    "air.researchTitle": "心理健康污名与 ADHD 普遍性共同界定了设计问题。",
    "air.researchBody":
      "前期调研关注新加坡青少年对心理健康的态度，并比较全球与新加坡语境下 ADHD 的普遍性。这些信息提示项目需要一种更容易接受、更私密、也更容易进入日常生活的支持方式。",
    "air.interviewLabel": "用户访谈",
    "air.interviewTitle": "用户需要低负担、非评判式的支持。",
    "air.interviewBody":
      "访谈显示，用户常在任务启动、持续注意与情绪波动中遇到困难。他们希望工具能在合适的时刻介入，同时不要带来额外认知负担。",
    "air.insightsLabel": "市场空缺与关键洞察",
    "air.insightsTitle": "机会点位于主动支持与无缝融入之间。",
    "air.insightsBody":
      "市场分析比较了孤立的触觉工具、可穿戴监测设备与 app 型支持。情境观察显示，碎片化工作与高认知负担会让用户放弃工具，因此最清晰的机会是一套主动、低打扰、能够融入日常节奏的多感官系统。",
    "air.insight1": "ADHD 用户最常在开始任务时遇到困难。",
    "air.insight2": "情绪会明显影响专注，并推动拖延。",
    "air.insight3": "工具必须低操作负担、低认知负担。",
    "air.insight4": "触觉提示有时比视觉提醒更有效。",
    "air.screeningLabel": "概念筛选",
    "air.screeningTitle": "Air-Focus 在可行性、有效性与易用性比较中逐渐成形。",
    "air.screeningBody":
      "多个概念围绕操作、可读性、反馈准确度、耐用性、制造难度与便携性进行筛选。手套方向保留下来，是因为它能将直接的身体反馈与紧凑的可穿戴形态结合。",
    "air.storyLabel": "故事板",
    "air.storyTitle": "压力瞬间被转化为一个可触摸的呼吸循环。",
    "air.storyBody":
      "故事板说明了预期交互流程：身体感到不适，可穿戴设备检测变化，气囊充气，用户按压气囊，触觉反馈帮助注意力和呼吸逐渐稳定。",
    "air.story1": "当压力升高时，身体先感受到不适。",
    "air.story2": "腕部装置检测心率变化。",
    "air.story3": "柔软的掌心气囊开始轻微充气。",
    "air.story4": "用户按压气囊，将紧张转化为触觉动作。",
    "air.story5": "触觉反馈帮助呼吸恢复稳定。",
    "air.story6": "呼吸回到正常状态，用户可以继续完成任务。",
    "air.processLabel": "制作过程",
    "air.processTitle": "将形态、材料、面料与传感逻辑一起测试。",
    "air.processBody":
      "制作过程从灵感收集和草图迭代出发，进入形态测试、材料测试、面料测试、功能测试，并最终与 Arduino 系统整合。",
    "air.productLabel": "产品展示",
    "air.productTitle": "原型结合了感知、柔和气压与佩戴舒适度。",
    "air.productBody":
      "最终原型包含掌心气囊、导气管、柔软腕套、Arduino 控制板与双微型气泵。它将抽象的情绪变化转化为一个可以握住的压力提示。",
    "air.outcomeLabel": "成果",
    "air.outcomeTitle": "由使用说明与配套 app 支撑的手套系统。",
    "air.outcomeBody":
      "最终成果包括手套的佩戴与使用说明，以及用于打卡、专注任务、时间可视化、设备管理和情绪进展记录的健康仪表板。",
    "air.manual": "用户手册",
    "eldercare.metaShort": "医疗健康系统 / 2026",
    "eldercare.title": "ElderCare 医嘱简化 AI",
    "eldercare.long": "一个将复杂医疗信息转化为清晰日常行动，并连接老人、监护人与医生的多触点照护系统。",
    "eldercare.overviewTitle": "把医疗语言转化为相互连接的日常照护流程。",
    "eldercare.overviewBody":
      "ElderCare 是一套面向老年慢病管理的协同医疗辅助系统，连接医生工作台、监护人 App、家庭提醒屏与服药设备。AI 将经过确认的医疗信息重组为通俗任务，执行记录再回传给监护人与医生。",
    "eldercare.role": "服务设计、系统架构、UX/UI 设计、AI 工作流、实体产品概念、功能原型",
    "eldercare.media": "多端 Web App、医嘱简化 AI、服药提醒设备、医疗健康仪表板",
    "eldercare.systemLabel": "系统逻辑",
    "eldercare.systemTitle": "用闭环连接医嘱、执行与后续跟进。",
    "eldercare.systemBody":
      "系统从医生的原始医嘱开始，由 AI 转化为通俗、行动导向的信息并交由人工审核。确认后的任务同步到监护人 App、家庭提醒屏与智能药盒；服药记录随后返回照护网络，支持后续复诊与调整判断。",
    "eldercare.touchpointsLabel": "四个协同触点",
    "eldercare.touchpointsTitle": "每个界面只承载对应用户真正需要的信息。",
    "eldercare.touchpointsBody":
      "医生负责发布和审核医嘱；监护人管理任务与不确定信息；家庭屏让今日安排持续可见；服药设备则把老人的交互压缩为一个明确提示和两个简单操作。",
    "eldercare.doctorTitle": "医生工作台",
    "eldercare.guardianTitle": "监护人 App",
    "eldercare.dashboardTitle": "家庭提醒屏",
    "eldercare.deviceTitle": "服药设备",
    "eldercare.openPrototype": "打开原型",
    "eldercare.aiLabel": "医嘱简化 AI",
    "eldercare.aiTitle": "AI 负责重组信息，而不是替代临床判断。",
    "eldercare.aiBody":
      "上传的处方与医嘱会被转化为药物、剂量、时间、复诊和补药任务。不确定内容会被明确标出并要求人工确认，使系统提供实际帮助，同时避免把生成内容包装成医疗建议。",
    "eldercare.productLabel": "实体产品",
    "eldercare.productTitle": "以识别代替复杂导航的温和周计划药盒。",
    "eldercare.productBody":
      "实体概念结合一周药物收纳、大尺寸信息屏、按时间段区分的颜色、声音提醒与可拆卸迷你药盒。它减少对手机的依赖，并将照护信息放入熟悉的家庭场景。",
    "eternal.meta": "03 / 动态影像",
    "eternal.metaShort": "动态影像 / 2023-2024",
    "eternal.title": "永恒羁绊",
    "eternal.desc": "实验影像与象征性视觉叙事。",
    "eternal.long": "一个通过中国山水构图、角色研究以及 2D 与 3D 场景构建完成的象征性影像作品。",
    "eternal.overviewTitle": "关于关系、信仰与转化的视觉叙事。",
    "eternal.overviewBody":
      "《永恒羁绊》通过实验影像探索神与人类之间的象征关系。项目从灵感研究与关系图谱出发，逐步发展为角色设计、分镜节奏与最终影像合成。",
    "eternal.role": "研究、角色设计、分镜、场景设计、视频剪辑",
    "eternal.media": "二维绘制、三维场景构建、实验影像",
    "eternal.researchLabel": "研究",
    "eternal.researchTitle": "灵感、访谈与关系图谱。",
    "eternal.researchBody":
      "前期研究梳理影像背后的情感与象征关系，收集参考、叙事方向与视觉线索，再将其转化为后续的视觉语言。",
    "eternal.characterLabel": "角色设计",
    "eternal.characterTitle": "作为象征载体的角色研究。",
    "eternal.characterBody":
      "角色设计承载隐喻、姿态与情绪。造型连接自然意象、转化过程，以及人类与神性存在之间的张力。",
    "eternal.finalLabel": "最终版本",
    "eternal.finalTitle": "最终构图与视觉整合。",
    "eternal.finalBody":
      "最终版本将象征性人物、发光球体、山水肌理与未来城市片段整合成一个完整的动态影像世界。",
    "eternal.storyboardLabel": "分镜",
    "eternal.storyboardTitle": "动态影像的顺序与节奏。",
    "eternal.storyboardBody":
      "分镜组织影像的视觉推进，定义镜头顺序、氛围变化，以及象征性场景之间的叙事节奏。",
    "eternal.outcomeLabel": "成果",
    "eternal.outcomeTitle": "最终场景与界面片段。",
    "eternal.outcomeBody":
      "成果画面呈现动态影像的最终氛围，在发光神性场景、手绘山水语言、界面片段与赛博城市之间切换。",
    "focus.meta": "04 / 交互",
    "focus.metaShort": "AR 游戏概念 / 2024",
    "focus.title": "专注岛",
    "focus.long": "一个面向 ADHD 儿童的 AR 游戏概念，通过岛屿场景和进阶逻辑支持专注与任务组织。",
    "focus.overviewTitle": "一个支持专注、日常任务与自我管理的 AR 奖励系统。",
    "focus.overviewBody":
      "《专注岛》把日常任务转化为温和的进阶游戏。儿童完成限时任务后获得角色卡，通过 AR 扫描触发角色动画并解锁岛屿，让进度变得可见、具体且有趣。",
    "focus.role": "研究、游戏设计、角色设计、分镜、Unity 原型",
    "focus.media": "AR 交互、二维动画、Unity、Vuforia、三维岛屿场景",
    "focus.inspirationLabel": "灵感与背景",
    "focus.inspirationTitle": "围绕注意力、情绪与日常任务压力展开设计。",
    "focus.inspirationBody":
      "项目从 ADHD 儿童常见体验出发：难以持续专注、冲动决策、情绪波动，以及容易忘记重要任务。背景研究将 ADHD 视为会影响学习、日常节奏、社交与自信的神经发育特征，因此概念更强调结构化支持，而不是惩罚式管理。",
    "focus.researchLabel": "调研",
    "focus.researchTitle": "症状、成因、访谈与设计机会。",
    "focus.researchBody":
      "调研梳理了遗传、环境、脑功能与心理社会因素，并比较不同年龄段的需求。最终设计方向聚焦于任务拆解、情绪调节、正向反馈，以及家长或照护者参与的进度支持。",
    "focus.dataLabel": "具体数据",
    "focus.dataTitle": "塑造设计问题的数据线索。",
    "focus.dataBody":
      "这些数据将未被支持的 ADHD 经验视为长期照护与学习支持问题，而不只是短暂注意力问题。它们推动了可见进度、即时反馈，以及可与照护者共同使用的奖励机制。",
    "focus.sketchLabel": "草图",
    "focus.sketchTitle": "从任务隐喻到岛屿世界观。",
    "focus.sketchBody":
      "草图将概念转化为寺庙修复、角色情绪状态与最终岛屿地图。岛屿结构让成长变得空间化：每完成一个任务，就显露出世界的另一部分。",
    "focus.storyboardLabel": "分镜",
    "focus.storyboardTitle": "任务完成变成奖励与发现的连续过程。",
    "focus.storyboardBody":
      "分镜呈现核心循环：完成任务、获得角色卡、扫描卡片、触发角色动画、显露对应岛屿，并逐步建立成就感。",
    "focus.experimentLabel": "实验",
    "focus.experimentTitle": "测试 AR 识别与 Unity 场景构建。",
    "focus.experimentBody":
      "实验使用 Unity 与 Vuforia 将实体卡片和虚拟场景连接起来。原型测试目标识别、物体显示、镜头切换，以及从卡片奖励到岛屿显露的过渡。",
    "focus.gameLabel": "游戏设计",
    "focus.gameTitle": "角色卡、岛屿与阶段性世界解锁。",
    "focus.gameBody":
      "每张角色卡对应一个主题岛屿。完成任务后获得卡片，扫描卡片会激活 AR 角色动画，并逐步解锁梦幻小镇、汽水镇、森林岛、雪山村与中央灯塔。",
    "focus.animationLabel": "角色动画",
    "focus.animationTitle": "作为情绪奖励的小型转化。",
    "focus.animationBody":
      "角色动画把进度转化为可见的愉悦瞬间。每个生物在任务节点后发生变化、生长或回应，让奖励不只是抽象数值，而是一个活的反馈。",
    "focus.codingLabel": "代码",
    "focus.codingTitle": "用于交互逻辑的原型脚本。",
    "focus.codingBody":
      "代码测试了目标识别、物体缩放、灯光反馈、旋转与镜头切换。这些脚本将奖励循环与 AR 场景行为连接起来。",
    "focus.flowLabel": "流程图",
    "focus.flowTitle": "包含奖励、回退与恢复的进度逻辑。",
    "focus.flowBody":
      "流程图定义了限时任务如何通向卡片奖励、AR 扫描、岛屿解锁与成功状态。如果任务未完成，系统会阶段性回退，而不是直接结束，使循环保持结构并允许恢复。",
    "focus.outcomeLabel": "成果",
    "focus.outcomeTitle": "AR 卡片奖励与解锁后的岛屿场景。",
    "focus.outcomeBody":
      "最终成果展示了角色卡、被云雾覆盖的初始状态，以及逐步显露的岛屿世界。系统通过游戏化发现，帮助儿童在作业、日常任务与自我管理中保持参与感。",
    "whispers.meta": "05 / 视觉系统",
    "whispers.metaShort": "视觉系统 / 2024",
    "whispers.title": "异乡漫游者的低语",
    "whispers.long": "一个受到边缘人物旅程、模糊性与共情启发的视觉传播与实验字体系统。",
    "whispers.overviewTitle": "一个关于离群者、路线与安静反抗的视觉身份系统。",
    "whispers.overviewBody":
      "《异乡漫游者的低语》受到《荒野生存》的启发，将离群者的旅程转化为基于路线的视觉系统。项目发展出地图研究、实验字体、海报、广告传播以及面向漫游者社群的 App 概念。",
    "whispers.role": "研究、视觉识别、字体设计、海报设计、App 概念",
    "whispers.media": "实验字体、视觉传播、界面概念",
    "whispers.inspirationLabel": "灵感与背景",
    "whispers.inspirationTitle": "从荒野故事到离群者的归属感。",
    "whispers.inspirationBody":
      "项目从 Christopher McCandless 的真实故事出发，关注那些离开熟悉系统、寻找自由、真实与独处的人。视觉系统不把离群者当作遥远对象，而是把他们的路线视为情绪移动与自我身份寻找的痕迹。",
    "whispers.mapLabel": "旅程地图",
    "whispers.mapTitle": "将路线作为视觉证据进行整理。",
    "whispers.mapBody":
      "旅程地图收集与 Christopher Johnson McCandless 相关的地点，并将卫星纹理作为后续字体系统的视觉来源。每张地图既是地点记录，也是一种潜在的字形路径。",
    "whispers.interviewLabel": "访谈",
    "whispers.interviewTitle": "倾听独处、自然与社交疲惫。",
    "whispers.interviewBody":
      "访谈片段呈现人们为什么被安静空间吸引：自然比社交表演更轻松，独自散步带来舒适感，未知的地景也激发探索欲。",
    "whispers.conceptLabel": "概念与视觉元素",
    "whispers.conceptTitle": "将旅行路线转化为叙事型字体系统。",
    "whispers.conceptBody":
      "概念结合地图纹理、路线线条与手绘转化过程。字母不只是视觉元素，也成为承载挣扎、勇气、模糊性与归属寻找的叙事工具。",
    "whispers.fontLabel": "字体设计",
    "whispers.fontTitle": "由路线痕迹塑造的 26 个字母。",
    "whispers.fontBody":
      "最终二维字体保留行走路径与地图等高线的不规则能量。每个字母都带有不同的压力、弯折与方向姿态。",
    "whispers.font3dLabel": "三维字体",
    "whispers.font3dTitle": "作为雕刻痕迹的立体字母。",
    "whispers.font3dBody":
      "三维版本让字母具有更强的材质感，将绘制路线转化为可放入海报、装置与展览空间中的雕塑性标记。",
    "whispers.postersLabel": "海报",
    "whispers.postersTitle": "关于安静反抗的海报构图。",
    "whispers.postersBody":
      "海报将实验字母、卫星纹理与荒野氛围结合，并通过 “Outsider steps always lead to unknown” 等短句形成传播语气。",
    "whispers.adLabel": "广告传播",
    "whispers.adTitle": "从社交媒体到展览空间的传播应用。",
    "whispers.adBody":
      "广告系统把海报延展为 Instagram 式传播与大型投影空间，想象这一视觉身份如何成为沉浸式的公共观看经验。",
    "whispers.appLabel": "App 设计",
    "whispers.appTitle": "作为路线分享社群的 Outlister。",
    "whispers.appBody":
      "App 概念将视觉系统延展为数字社群，用于路线发现、位置分享、个人资料交换、消息更新、旅程进度与地点叙事。",
    "micro.meta": "06 / 世界观构建",
    "micro.metaShort": "世界观构建 / 2023",
    "micro.title": "微观奇境",
    "micro.long": "一个从微生物研究出发，结合手绘环境、角色草图与思辨场景设计的游戏式 PV 概念。",
    "micro.overviewTitle": "一个以游戏 PV 方式构建的手绘微生物世界。",
    "micro.overviewBody":
      "《微观奇境》将微生物想象成彼此连接的工作社区。项目把关于分解、物质循环与人类认知的研究转化为带有角色、环境与动态影像结果的视觉世界。",
    "micro.role": "研究、概念发展、角色设计、场景设计、视频剪辑",
    "micro.media": "二维绘制、游戏式 PV、微生物世界观构建、实验动态影像",
    "micro.inspirationLabel": "灵感与背景",
    "micro.inspirationTitle": "从分解过程到隐藏的工作社区。",
    "micro.inspirationBody":
      "项目从死亡后身体回归自然的想法出发。它并不把分解视为消失，而是把微生物看作主动的行动者：它们分解物质、重新连接有机生命，并在人类世界下方构成一个不可见的社区。",
    "micro.researchLabel": "研究",
    "micro.researchTitle": "人类认知、微生物时间线与物质循环。",
    "micro.researchBody":
      "访谈显示，很多人对微生物了解很少，甚至倾向于回避这个主题。研究把分解过程、地球物质诞生与人类中心的生活习惯连接起来，并将这些发现转化为更容易进入的微生物视觉世界。",
    "micro.conceptionLabel": "概念",
    "micro.conceptionTitle": "将微生物类型转化为空间化社区。",
    "micro.conceptionBody":
      "概念将不同微生物拆解为具有差异的环境和行为。生长速度、分布范围、表面积与繁殖方式都成为视觉线索，用来发展每个社区的形态、尺度、色彩与氛围。",
    "micro.graphicLabel": "图形设计",
    "micro.graphicTitle": "分镜草图与场景细化。",
    "micro.graphicBody":
      "图形设计从线稿分镜推进到完整场景。每个场景对应一种微生物类型，使玩家仿佛在一张相互连接的地图中穿行于不同的微生物空间。",
    "micro.characterLabel": "角色设计",
    "micro.characterTitle": "作为游戏角色的微生物形象。",
    "micro.characterBody":
      "角色设计将微观形态转化为更容易亲近和识别的形象。气体、真菌、噬菌体、病毒体、病毒与放线菌被简化为不同轮廓，让微生物社区显得更鲜活。",
    "micro.filmTitle": "视频记录与最终 PV 氛围。",
    "micro.outcomeLabel": "结果",
    "micro.outcomeTitle": "感染细菌的病毒。",
    "micro.outcomeBody":
      "最终视觉序列通过 loading 画面、地图场景与细节丰富的微生物环境，暗示一个更完整的互动世界。项目也指向未来的游戏体验，让玩家能更深入探索微生物社区之间的关系。",
    "workflow.meta": "07 / 研究海报",
    "workflow.metaShort": "研究海报 / 2025",
    "workflow.title": "工作流评估",
    "workflow.long": "一项比较角色动画早期工作流程的结构化研究，涵盖方法、数据分析与局限性。",
    "workflow.overviewTitle": "评估动画制作中的 AI 辅助工作流。",
    "workflow.overviewBody":
      "本项目研究 AI 辅助如何改变 Live2D 初学者的角色动画制作过程。研究对比手动工作流与 AI 辅助工作流，重点考察完成时间、感知负担、输出质量、结构稳定性以及用户的检查行为。",
    "workflow.role": "研究设计、工作流分析、实验设计、数据可视化、海报系统",
    "workflow.media": "研究海报、Live2D 工作流研究、数据分析、对比评估",
    "workflow.backgroundLabel": "灵感与背景",
    "workflow.backgroundTitle": "AI 可以减少重复劳动，但也会改变创意控制发生的位置。",
    "workflow.backgroundBody":
      "项目源于制作效率与动画质量之间的张力。AI 工具能够加速切图、分层等早期任务，但动画工作流仍然依赖人的判断、图层组织、绑定检查与视觉一致性。本研究关注如何在不削弱最终角色控制力的前提下整合 AI 支持。",
    "workflow.researchLabel": "研究过程",
    "workflow.researchTitle": "梳理研究问题、目标、研究问题与假设。",
    "workflow.researchBody":
      "研究过程为动画制作定义了一套结构化的人机协作工作流，并检验自动化如何影响不同制作阶段的时间、认知负担、输出稳定性与检查行为。",
    "workflow.methodologyLabel": "方法设计",
    "workflow.methodologyTitle": "准备可用于对比的受控角色素材。",
    "workflow.methodologyBody":
      "研究使用一套视觉组件已经拆分的角色原画，以保持两组实验输入一致，并让参与者完成可比较的切图、清理、绑定与面部追踪任务。",
    "workflow.methodLabel": "实验方法",
    "workflow.methodTitle": "通过平行任务路径比较手动与 AI 辅助工作流。",
    "workflow.methodBody":
      "手动组使用常见创意软件完成人工切图与绑定；AI 辅助组使用 SeeThrough 快速切图并辅助绑定，之后在 Live2D Cubism 中完成图层清理与测试。",
    "workflow.developmentLabel": "方法发展过程",
    "workflow.developmentTitle": "既有研究共同塑造了受控实验设计。",
    "workflow.developmentBody":
      "既有研究为任务式比较、图层级可控性与效率视角提供依据。最终实验聚焦初学者，并加入超越自我报告的行为测量。",
    "workflow.experimentLabel": "实验工作流",
    "workflow.experimentTitle": "两种实验条件均使用同一套十步制作流程。",
    "workflow.experimentBody":
      "实验覆盖完整的 Live2D 角色流程，从概念草图、最终原画到图层拆分、清理、绑定、动作测试与模型导出，使各阶段可以被逐一比较。",
    "workflow.measuresLabel": "测量方法",
    "workflow.measuresTitle": "同时测量效率、负担转移、质量与用户行为。",
    "workflow.measuresBody":
      "研究结合时间记录、问卷、输出分析、屏幕录制与观察，不仅比较速度，也考察参与者在哪里遇到困难、需要多少检查，以及输出结构是否稳定。",
    "workflow.comparisonLabel": "工作流对比",
    "workflow.comparisonTitle": "两条路径共享同一流程，但在 AI 介入的阶段存在差异。",
    "workflow.comparisonBody":
      "两组从相同输入开始。主要区别是 AI 在切图和绑定阶段介入，在减少人工操作的同时，仍需要用户进行修正、清理与输出检查。",
    "workflow.storyLabel": "分镜与影响模型",
    "workflow.storyTitle": "手动流程稳定但缓慢；AI 流程快速，却需要谨慎修正。",
    "workflow.storyBody":
      "分镜呈现两种用户体验：手动路径更慢但更精确；AI 辅助路径能快速生成结果，却可能带来混乱图层和额外清理。影响模型进一步连接可用性、效率、输出质量与用户自主性。",
    "workflow.manualPath": "手动路径",
    "workflow.aiPath": "AI 辅助路径",
    "workflow.impactModel": "最终影响模型",
    "workflow.dataLabel": "数据分析",
    "workflow.dataTitle": "AI 缩短了早期制作时间，但清理与测试暴露出新的不稳定性。",
    "workflow.dataBody":
      "分阶段数据表明，AI 在切图阶段具有明显优势，并显著缩短绑定时间；手动流程在清理和测试阶段更强，因为 AI 产生的不一致需要额外修正与检查。",
    "workflow.averageTitle": "各阶段平均时间对比",
    "workflow.averageSubtitle": "所有角色在各制作阶段的平均用时（分钟）",
    "workflow.slicingTitle": "切图时间（分钟）",
    "workflow.slicingManual": "手动：精度高，图层结构清晰且可控，但时间与人工成本较高。",
    "workflow.slicingAI": "AI：每个角色约两分钟，但命名不一致、部件缺失、空图层与分离不完整等问题仍需检查。",
    "workflow.cleanupTitle": "图层清理时间（分钟）",
    "workflow.cleanupManual": "手动：切图组织较好，几乎不需要额外清理或修改。",
    "workflow.cleanupAI": "AI：需要投入更多时间去除白边、修复错误分离、检查问题并重新命名图层。",
    "workflow.riggingTitle": "绑定时间（分钟）",
    "workflow.riggingManual": "手动：速度较慢，但可以精确处理复杂动画，并产生更稳定自然的结果。",
    "workflow.riggingAI": "AI：适合快速制作基础模型，但在运动角度、细节质量和输出稳定性上存在限制。",
    "workflow.testingTitle": "面部追踪测试（分钟）",
    "workflow.testingManual": "手动：测试结果一致且可预测，整体表现稳定可靠。",
    "workflow.testingAI": "AI：需要额外验证追踪准确度，并修正意外行为。",
    "workflow.totalLabel": "总体用时",
    "workflow.totalTitle": "AI 辅助工作流降低了整体制作时间。",
    "workflow.totalBody":
      "在被测角色中，AI 辅助降低了综合制作时间，尤其压缩了早期切图工作。但这种时间优势仍需与后续检查和修正成本共同衡量。",
    "workflow.surveyLabel": "问卷结果",
    "workflow.surveyTitle": "参与者偏好 AI 的速度与早期制作效率，但更认可手动流程的稳定性。",
    "workflow.surveyBody":
      "问卷显示，参与者明显偏好 AI 辅助带来的速度和较低负担；与此同时，手动流程在输出稳定性上的评分更高，说明 AI 最适合与谨慎的人为验证结合使用。",
    "workflow.findingsLabel": "研究发现",
    "workflow.findingsTitle": "AI 最适合作为提速工具，而不是取代创意检查。",
    "workflow.findingsBody":
      "结果支持 AI 辅助切图和早期制作的效率价值，同时部分支持负担转移与质量权衡。最明确的结论是：AI 应作为人主导流程中的可控支持层。",
    "workflow.reflectionLabel": "局限、未来方向与结论",
    "workflow.reflectionTitle": "AI 辅助应被设计为可控的工作流伙伴。",
    "workflow.limitationsLabel": "研究局限",
    "workflow.limitationsBody":
      "本研究采用面向初学者的受控实验，因此未必能完全代表专业工作室流程或长期制作习惯。任务范围也集中在部分 Live2D 阶段，更广泛的角色方向、风格判断与制作管理仍需继续研究。",
    "workflow.futureLabel": "未来方向",
    "workflow.futureBody":
      "后续研究可扩大参与者数量、增加角色风格类型并延长制作周期。下一步可测试混合式界面，让用户决定 AI 何时介入、自动化程度，以及进入下一阶段前哪些内容必须人工审核。",
    "workflow.conclusionLabel": "结论",
    "workflow.conclusionBody":
      "研究表明，AI 辅助动画工作流能够显著减少早期制作的时间与负担，但也会将劳动转移到清理、检查和修正阶段。更可靠的方向并非完全自动化，而是保护创意控制并减少重复工作的结构化人机协作流程。",
    "about.label": "简介",
    "about.heading": "人本设计、用户体验研究与视觉叙事。",
    "about.body":
      "我关注用户体验研究、医疗健康设计、服务设计、AI 辅助工作流、数字产品设计，以及动效与交互设计。我的实践连接研究准备、观察记录、旅程地图、原型、界面研究、视觉系统与叙事型设计沟通。",
    "contact.label": "联系",
    "contact.heading": "欢迎设计、研究与视觉叙事相关的合作与机会。",
    "project.back": "返回项目",
    "project.overview": "概览",
    "project.role": "职责",
    "project.media": "媒介",
    "project.film": "项目视频",
    "project.filmHeading": "项目概念、交互逻辑与最终视觉方向的视频记录。",
    "project.visual": "视觉系统",
    "project.visualHeading": "关键视觉方向、字体实验与传播氛围展示。",
    "project.all": "全部项目",
    "project.next": "下一个项目",
    "common.close": "关闭",
  },
};

const header = document.querySelector("[data-header]");
const revealItems = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".top-nav a");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll("[data-project-card]");
const languageButtons = document.querySelectorAll("[data-set-language]");
const lightbox = document.querySelector("[data-image-lightbox]");
const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
const lightboxClose = document.querySelector("[data-lightbox-close]");
const lightboxPrevious = document.querySelector("[data-lightbox-prev]");
const lightboxNext = document.querySelector("[data-lightbox-next]");
const getLightboxTriggers = () => [...document.querySelectorAll("[data-lightbox-src]")];
const microTextItems = document.querySelectorAll(
  ".hero-actions a, .back-link, .project-pager a, .contact-links a, .eldercare-prototype-heading a"
);
const microPillItems = document.querySelectorAll(
  ".filter-bar button, .language-switcher button, .image-lightbox-close, .image-lightbox-arrow"
);
const microMediaItems = document.querySelectorAll(
  "main [data-lightbox-src]"
);
const microIconItems = document.querySelectorAll(".project-open");

const storageKey = "lan-li-site-language";
let currentLightboxIndex = -1;

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
};

const applyLanguage = (language) => {
  const locale = translations[language] || translations.en;

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (key in locale) node.textContent = locale[key];
  });

  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.title = language === "zh" ? "李澜 | 作品集" : "Lan Li | Portfolio";

  languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.setLanguage === language);
  });

  try {
    window.localStorage.setItem(storageKey, language);
  } catch (error) {
    // Ignore storage failures in private or restricted contexts.
  }
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12 }
);

revealItems.forEach((item) => revealObserver.observe(item));

microTextItems.forEach((item, index) => {
  item.classList.add("micro-interaction", "micro-text");
});

microPillItems.forEach((item, index) => {
  item.classList.add("micro-interaction", "micro-pill");
});

microMediaItems.forEach((item, index) => {
  item.classList.add("micro-interaction", "micro-media");
});

microIconItems.forEach((item, index) => {
  item.classList.add("micro-interaction");
});

const projectTextObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-text-visible");
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            entry.target.classList.add("is-text-visible");
          });
        });
        return;
      }

      entry.target.classList.remove("is-text-visible");
    });
  },
  {
    rootMargin: "-8% 0px -8% 0px",
    threshold: 0.18,
  }
);

projectCards.forEach((card, index) => {
  card.style.setProperty("--card-delay", `${(index % 2) * 110}ms`);
  projectTextObserver.observe(card);

  const media = card.querySelector(".project-media");
  if (!media) return;

  media.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const rect = media.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--card-x", `${x * -24}px`);
    card.style.setProperty("--card-y", `${y * -18}px`);
    card.style.setProperty("--hover-rx", `${y * -6}deg`);
    card.style.setProperty("--hover-ry", `${x * 7}deg`);
  });

  media.addEventListener("pointerleave", () => {
    card.style.setProperty("--card-x", "0px");
    card.style.setProperty("--card-y", "0px");
    card.style.setProperty("--hover-rx", "0deg");
    card.style.setProperty("--hover-ry", "0deg");
  });
});

let projectNavigationInProgress = false;
const projectTransitionStorageKey = "lan-li-project-transition";

const createProjectTransitionLayer = ({ rect, radius, src, alt, objectPosition }) => {
  const backdrop = document.createElement("div");
  backdrop.className = "project-page-transition-backdrop";

  const layer = document.createElement("div");
  layer.className = "project-page-transition";
  layer.style.left = `${rect.left}px`;
  layer.style.top = `${rect.top}px`;
  layer.style.width = `${rect.width}px`;
  layer.style.height = `${rect.height}px`;
  layer.style.borderRadius = radius;

  const image = document.createElement("img");
  image.src = src;
  image.alt = alt;
  image.style.objectPosition = objectPosition;
  layer.appendChild(image);

  document.body.append(backdrop, layer);
  return { backdrop, layer };
};

projectCards.forEach((card) => {
  card.addEventListener("click", (event) => {
    if (
      projectNavigationInProgress ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const media = card.querySelector(".project-media");
    const image = media?.querySelector("img");
    if (!media || !image) return;

    event.preventDefault();
    projectNavigationInProgress = true;
    document.body.classList.add("is-project-transitioning");

    const destination = new URL(card.href, window.location.href);
    const rect = media.getBoundingClientRect();
    const mediaStyle = window.getComputedStyle(media);
    const imageStyle = window.getComputedStyle(image);
    const transitionData = {
      src: image.currentSrc || image.src,
      alt: image.alt,
      objectPosition: imageStyle.objectPosition,
    };

    if (destination.origin === window.location.origin) {
      try {
        window.sessionStorage.setItem(
          projectTransitionStorageKey,
          JSON.stringify(transitionData)
        );
      } catch (error) {
        // Continue without the destination-page fade if storage is unavailable.
      }
    }

    const { backdrop, layer } = createProjectTransitionLayer({
      rect,
      radius: mediaStyle.borderRadius,
      ...transitionData,
    });
    const blackout = document.createElement("div");
    blackout.className = "project-page-transition-blackout";
    document.body.appendChild(blackout);

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        backdrop.classList.add("is-active");
        layer.classList.add("is-active");
      });
    });

    window.setTimeout(() => {
      layer.classList.add("is-darkening");
      blackout.classList.add("is-active");
    }, 760);

    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, 1650);
  });
});

if (!document.body.classList.contains("home-page")) {
  try {
    const storedTransition = window.sessionStorage.getItem(projectTransitionStorageKey);
    if (storedTransition) {
      window.sessionStorage.removeItem(projectTransitionStorageKey);
      const transitionData = JSON.parse(storedTransition);
      const blackout = document.createElement("div");
      blackout.className =
        "project-page-transition-blackout is-active is-incoming";
      document.body.appendChild(blackout);
      document.body.classList.add("is-project-transitioning");
      document.documentElement.classList.remove("is-project-arriving");

      window.setTimeout(() => {
        blackout.classList.add("is-leaving");
        document.body.classList.remove("is-project-transitioning");
      }, 300);

      window.setTimeout(() => blackout.remove(), 1360);
    }
  } catch (error) {
    document.documentElement.classList.remove("is-project-arriving");
    // Ignore malformed or unavailable transition state.
  }
}

window.addEventListener("pageshow", () => {
  projectNavigationInProgress = false;
  const incomingTransition = document.querySelector(
    ".project-page-transition.is-incoming, .project-page-transition-blackout.is-incoming"
  );
  if (!incomingTransition) {
    document.body.classList.remove("is-project-transitioning");
  }
  document
    .querySelectorAll(
      ".project-page-transition:not(.is-incoming), .project-page-transition-backdrop, .project-page-transition-blackout:not(.is-incoming)"
    )
    .forEach((item) => item.remove());
});

if (projectCards.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let projectMotionFrame = 0;
  let projectScrollActivity = 0;
  let projectScrollActivityTarget = 0;

  const updateProjectShapeField = () => {
    const viewportCenter = window.innerHeight * 0.5;
    const influenceRadius = window.innerHeight * 0.92;

    for (let index = 0; index < projectCards.length; index += 2) {
      const rowCards = [projectCards[index], projectCards[index + 1]].filter(Boolean);
      const media = rowCards[0]?.querySelector(".project-media");
      if (!media) return;

      const mediaRect = media.getBoundingClientRect();
      if (mediaRect.bottom < -180 || mediaRect.top > window.innerHeight + 180) {
        rowCards.forEach((card) => {
          card.dataset.fieldInfluence = "0";
        });
        continue;
      }

      const cardCenter = mediaRect.top + mediaRect.height * 0.5;
      const distance = Math.min(
        1,
        Math.abs(cardCenter - viewportCenter) / influenceRadius
      );
      const proximity = 1 - distance;
      const centerInfluence = proximity * proximity * (3 - 2 * proximity);
      rowCards.forEach((card) => {
        card.dataset.fieldInfluence = centerInfluence.toFixed(4);
      });
    }
  };

  const renderProjectScrollMotion = () => {
    projectScrollActivity +=
      (projectScrollActivityTarget - projectScrollActivity) *
      (projectScrollActivityTarget > projectScrollActivity ? 0.18 : 0.075);
    projectScrollActivityTarget *= 0.88;
    let fieldIsSettling = false;

    projectCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;
      const fieldInfluence = Number(card.dataset.fieldInfluence || 0);
      const fieldTarget = 1 - fieldInfluence * 0.105 * projectScrollActivity;
      const fieldCurrent = Number(card.dataset.fieldCurrent || 1);
      const fieldNext = fieldCurrent + (fieldTarget - fieldCurrent) * 0.12;
      card.dataset.fieldCurrent = fieldNext.toFixed(5);
      card.style.setProperty("--media-scale-x", fieldNext.toFixed(5));
      if (Math.abs(fieldTarget - fieldNext) > 0.00015) fieldIsSettling = true;
    });

    if (
      projectScrollActivity > 0.002 ||
      projectScrollActivityTarget > 0.002 ||
      fieldIsSettling
    ) {
      projectMotionFrame = window.requestAnimationFrame(renderProjectScrollMotion);
      return;
    }

    projectCards.forEach((card) => {
      card.dataset.fieldCurrent = "1";
      card.style.setProperty("--media-scale-x", "1");
    });
    projectMotionFrame = 0;
  };

  updateProjectShapeField();
  projectMotionFrame = window.requestAnimationFrame(renderProjectScrollMotion);

  window.addEventListener(
    "scroll",
    () => {
      updateProjectShapeField();
      if (!projectMotionFrame) {
        projectMotionFrame = window.requestAnimationFrame(renderProjectScrollMotion);
      }
    },
    { passive: true }
  );

  let lastProjectTouchY = 0;

  window.addEventListener(
    "touchstart",
    (event) => {
      lastProjectTouchY = event.touches[0]?.clientY || 0;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (event) => {
      const touchY = event.touches[0]?.clientY || lastProjectTouchY;
      const deltaY = lastProjectTouchY - touchY;
      lastProjectTouchY = touchY;
      projectScrollActivityTarget = Math.min(
        1,
        Math.max(projectScrollActivityTarget, Math.abs(deltaY) / 24)
      );
      if (!projectMotionFrame) {
        projectMotionFrame = window.requestAnimationFrame(renderProjectScrollMotion);
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", updateProjectShapeField, { passive: true });

  window.addEventListener(
    "wheel",
    (event) => {
      projectScrollActivityTarget = Math.min(
        1,
        Math.max(projectScrollActivityTarget, Math.abs(event.deltaY) / 150)
      );
      if (!projectMotionFrame) {
        projectMotionFrame = window.requestAnimationFrame(renderProjectScrollMotion);
      }
    },
    { passive: true }
  );
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const active = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!active) return;

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${active.target.id}`);
    });
  },
  { rootMargin: "-42% 0px -46% 0px", threshold: [0, 0.25, 0.6] }
);

["projects", "about", "contact"].forEach((id) => {
  const section = document.getElementById(id);
  if (section) sectionObserver.observe(section);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("is-active", item === button));

    projectCards.forEach((card) => {
      const categories = card.dataset.category || "";
      card.hidden = filter !== "all" && !categories.includes(filter);
    });

    document.body.classList.toggle("is-filtering", filter !== "all");
  });
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.setLanguage));
});

document.querySelectorAll(".project-hero-video, .chapter-image").forEach((item) => {
  item.addEventListener("pointermove", (event) => {
    const rect = item.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    item.style.setProperty("--tilt-x", `${x * 3.4}deg`);
    item.style.setProperty("--tilt-y", `${y * -3.4}deg`);
  });

  item.addEventListener("pointerleave", () => {
    item.style.setProperty("--tilt-x", "0deg");
    item.style.setProperty("--tilt-y", "0deg");
  });
});

const openLightbox = (index) => {
  const lightboxTriggers = getLightboxTriggers();
  if (!lightbox || !lightboxImage || !lightboxTriggers[index]) return;
  currentLightboxIndex = index;
  const trigger = lightboxTriggers[index];
  const image = trigger.querySelector("img");
  lightboxImage.src = trigger.dataset.lightboxSrc;
  lightboxImage.alt = image ? image.alt : "";
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
};

const closeLightbox = () => {
  if (!lightbox || !lightboxImage) return;
  lightbox.hidden = true;
  lightboxImage.src = "";
  currentLightboxIndex = -1;
  document.body.style.overflow = "";
};

const stepLightbox = (direction) => {
  const lightboxTriggers = getLightboxTriggers();
  if (!lightboxTriggers.length || currentLightboxIndex < 0) return;
  const nextIndex = (currentLightboxIndex + direction + lightboxTriggers.length) % lightboxTriggers.length;
  openLightbox(nextIndex);
};

document.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-lightbox-src]");
  if (!trigger) return;
  const lightboxTriggers = getLightboxTriggers();
  const index = lightboxTriggers.indexOf(trigger);
  if (index < 0) return;
  event.preventDefault();
  openLightbox(index);
});

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
if (lightboxPrevious) lightboxPrevious.addEventListener("click", () => stepLightbox(-1));
if (lightboxNext) lightboxNext.addEventListener("click", () => stepLightbox(1));

window.addEventListener("keydown", (event) => {
  if (!lightbox || lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

window.addEventListener("scroll", setHeaderState, { passive: true });

let savedLanguage = "en";
try {
  savedLanguage = window.localStorage.getItem(storageKey) || "en";
} catch (error) {
  savedLanguage = "en";
}

applyLanguage(savedLanguage === "zh" ? "zh" : "en");
setHeaderState();
