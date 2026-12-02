export interface ProjectItem {
  id: string;
  title: string;
  org: string;
  year: string;
  category: 'manipulation' | 'perception' | 'systems';
  badge: string;
  featured: boolean;
  image?: string;
  imageContain?: boolean;
  summary: string;
  metrics: string[];
  tags: string[];
  links: { label: string; url: string }[];
}

export const SITE = {
  name: 'Yuhong Chen',
  handle: 'ForthgoerGa',
  title: 'Yuhong Chen — Embodied AI & Dexterous Manipulation',
  role: 'AI & Robotics Researcher · NTU Singapore',
  email: 'chenoae@outlook.com',
  github: 'https://github.com/ForthgoerGa',
  linkedin: 'https://www.linkedin.com/in/leoyuhong',
  location: 'Singapore',
};

export const NARRATIVE_ARC = [
  {
    step: '01 · PERCEIVE',
    title: 'On-Device Perception',
    desc: 'Open-vocabulary detection and VLM-as-a-judge compliance running locally on mobile robots.',
    meta: 'Delta–NTU Lab · ~97% det / ~83% approach',
    core: false,
  },
  {
    step: '02 · GENERALIZE (CORE)',
    title: 'One Model, Any Hand',
    desc: 'Interaction-centric surface-patch and SE(3) graph diffusion policies trained on a 280-GPU data flywheel.',
    meta: 'RoboScience · 12 hands · 89% real-world',
    core: true,
  },
  {
    step: '03 · CLOSE THE LOOP',
    title: 'Visuo-Tactile Recovery',
    desc: 'High-frequency tactile sensing on the Sharpa hand to detect slip and recover online at contact.',
    meta: 'PINE Lab, NTU · Self-Refining VLA',
    core: false,
  },
  {
    step: 'NEXT · WORLD MODELS',
    title: 'Physical Priors',
    desc: 'Programmable video world models as embodiment-agnostic planners and physics-informed evaluators.',
    meta: 'Research Direction · Video → Action',
    core: false,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'patro-grasp',
    title: 'PaTRO-Grasp & Unified Cross-Embodiment Manipulation',
    org: 'RoboScience · Manipulation Foundation Models',
    year: '2026',
    category: 'manipulation',
    badge: 'Research · Under Review',
    featured: true,
    image: '/images/roboscience-hero.png',
    summary:
      'Co-authored PaTRO-Grasp for zero-shot cross-embodiment dexterous grasping with surface-patch representations. Trained a unified 200M-parameter Graph Transformer Diffusion Policy across 12 embodiments (11 dexterous hands + 1 gripper) powered by a 35-node / 280-GPU distributed RL & kinematic data flywheel.',
    metrics: ['12 Embodiments', '200M Unified Policy', '89% Real-World Success', '250M+ Grasp Samples'],
    tags: ['Graph Diffusion', 'PPO', 'Isaac Sim', 'cuRobo', 'Distributed GPU'],
    links: [{ label: 'Read Research Note →', url: '/writing/scaling-embodied-manipulation' }],
  },
  {
    id: 'prism-lingbot',
    title: 'PrismLingBot — LingBot VLA 2 + PrismWAM Integration',
    org: 'Embodio-NTU · LingBot VLA 2 Challenge',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · RoboTwin 2',
    featured: true,
    image: '/images/lingbot-results.png',
    imageContain: true,
    summary:
      'Integrated LingBot VLA 2 visual-language prefixes into PrismWAM-Star’s three-stream world model via a gated rank-8 fusion adapter for 50-task bimanual manipulation on RoboTwin 2, paired with V6/V7 visual augmentation and PiGDM real-time chunking.',
    metrics: ['92.4% Clean (462/500)', '69.2% Randomized', '80.8% Overall · 50 Tasks'],
    tags: ['VLA', 'World Models', 'RoboTwin 2', 'FSDP2', 'PyTorch'],
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/Embodio-NTU/LingBot-VLA-2-challenge' },
    ],
  },
  {
    id: 'touchrecovery',
    title: 'TouchRecovery — Visuo-Tactile Failure Recovery on Sharpa Hand',
    org: 'PINE Lab, NTU · Final Year Project',
    year: '2026 – Present',
    category: 'manipulation',
    badge: 'Ongoing · Visuo-Tactile VLA',
    featured: true,
    image: '/images/touchrecovery-tactile.png',
    summary:
      'Building self-refining Vision-Language-Action policies with high-frequency visuo-tactile feedback on the UR5e + Sharpa dexterous hand for contact-rich test-tube pick-and-insert tasks where hand self-occlusion blinds external cameras.',
    metrics: ['UR5e + Sharpa Hand', 'RTX Tactile Maps', 'Closed-Loop Recovery'],
    tags: ['Tactile Sensing', 'VLA', 'Isaac Sim', 'Sim-to-Real', 'Manipulation'],
    links: [{ label: 'World Models & Feedback →', url: '/writing/world-models-as-physical-priors' }],
  },
  {
    id: 'delta-inspection',
    title: 'On-Device VLM + ROS 2 Autonomous Field Inspection',
    org: 'Delta–NTU Corporate Lab',
    year: '2025 – 2026',
    category: 'perception',
    badge: 'Real-Robot Deployment',
    featured: true,
    image: '/images/delta-robot.jpg',
    summary:
      'Independently built an end-to-end local inspection stack (OWLv2 detection → RGB-D pinhole localization → Nav2 fixed-stand-off approach → multi-view Gemma 3 VLM-as-a-judge compliance check) running entirely on NVIDIA Jetson Orin aboard a Ranger Mini patrol robot.',
    metrics: ['~97% Detection', '~83% Approach', '~70 NTU Field Trials', '100% On-Device Orin'],
    tags: ['ROS 2', 'Nav2', 'Jetson Orin', 'OWLv2', 'Gemma 3', 'Gazebo'],
    links: [{ label: 'View in CV →', url: '/cv#experience' }],
  },
  {
    id: 'ureca-ood',
    title: 'Few-Shot OOD Rainforest Species Detection (CLIP + ProtoNet)',
    org: 'NTU URECA · Forest Recovery Digital Companion',
    year: '2024 – 2025',
    category: 'perception',
    badge: 'Open Source · Research Paper',
    featured: true,
    image: '/images/ureca-pipeline.png',
    imageContain: true,
    summary:
      'CLIP ViT-B/32 + Prototypical Network pipeline for few-shot canopy classification and out-of-distribution detection on 8-band multispectral UAV imagery across two Singapore rainforest sites, with multi-view sampled-mean and learned ensemble overlap reduction.',
    metrics: ['84% OOD Accuracy (+20%)', 'ROC AUC 0.9271', '8-Band UAV Imagery'],
    tags: ['CLIP ViT', 'Prototypical Networks', 'Few-Shot', 'OOD Detection', 'PyTorch'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
      },
    ],
  },
  {
    id: 'portable-film-digitizer',
    title: 'Portable Multi-Format Film Digitization System',
    org: 'UIUC ECE 445 · Hardware & Agentic CV',
    year: '2026',
    category: 'systems',
    badge: 'Open Source · 5 Stars',
    featured: true,
    image: '/images/film-digitizer-diagram.png',
    imageContain: true,
    summary:
      'Battery-powered portable film digitizer supporting 35mm, 120 medium-format, and Instax prints. Captures raw frames via embedded firmware, streams over Wi-Fi, and runs an agentic cloud post-processing workflow for negative inversion and color restoration.',
    metrics: ['35mm / 120 / Instax', 'Embedded C + Wi-Fi', 'Agentic Post-Processing'],
    tags: ['Embedded C', 'Hardware/PCB', 'Computer Vision', 'Agentic Workflow'],
    links: [{ label: 'GitHub Repository ↗', url: 'https://github.com/ForthgoerGa/Portable-film-digitizer' }],
  },
  {
    id: 'recap-cosmos',
    title: 'ReCAP-Cosmos-Policy: Multimodal Visual & Latent Retrieval',
    org: 'Open-Source Extension',
    year: '2026',
    category: 'manipulation',
    badge: 'Open Source · Ablation Suite',
    featured: false,
    image: '/images/lingbot-rollout.png',
    summary:
      'Extended ReCAP on PushT with process-isolated Qwen3-VL-Embedding-2B/8B dense & two-stage reranking, visual + RBF-state late fusion, and frozen Wan 2.1 VAE image/video latent retrieval with agent-state sweeps and 8 automated test suites.',
    metrics: ['Qwen3-VL 2B/8B', 'Wan 2.1 VAE Latents', '30+ Ablation Configs'],
    tags: ['Retrieval Policy', 'Qwen3-VL', 'Wan VAE', 'Cosmos Policy', 'PyTorch'],
    links: [
      {
        label: 'GitHub Branch ↗',
        url: 'https://github.com/ForthgoerGa/ReCAP-Cosmos-Policy/tree/feat/qwen3-vl-emb-retrieval',
      },
    ],
  },
  {
    id: 'coil20-sparse-view',
    title: 'Sparse-View Object Recognition on COIL-20',
    org: 'NTU IE4476 · Pattern Recognition',
    year: '2026',
    category: 'perception',
    badge: 'Open Source · From Scratch',
    featured: false,
    image: '/images/coil20-protocol.png',
    imageContain: true,
    summary:
      'Controlled from-scratch NumPy/SciPy empirical study comparing PCA, PCA+LDA (Fisherface), and Eigenfeature Regularisation (ERE) as training-view counts vary from 2 to 18 angles per object.',
    metrics: ['From-Scratch NumPy/SciPy', '20 Random Splits', 'CV Dim Selection'],
    tags: ['PCA', 'Fisherface', 'Eigenfeature Regularisation', 'NumPy', 'SciPy'],
    links: [
      {
        label: 'GitHub Repository ↗',
        url: 'https://github.com/ForthgoerGa/COIL-20-sparse-view-object-classification-IE4476',
      },
    ],
  },
];

export const PUBLICATIONS = [
  {
    venue: 'Under Review · 2026',
    title: 'PaTRO-Grasp: Zero-Shot Cross-Embodiment Dexterous Grasping with Surface Patches',
    authors: 'Co-author · RoboScience Foundation Intelligence (supervised by Prof. Lin Shao)',
    note: 'A follow-up to D(R,O) Grasp (ICRA 2025 Best Paper Award) and T(R,O) Grasp. Encodes hand–object interaction via surface patches and relative SE(3) graph diffusion for zero-shot transfer across unseen dexterous hands.',
  },
  {
    venue: 'NTU URECA Research Paper · 2025',
    title: 'Prototypical-Network-Based Out-of-Distribution Species Detection for Rainforest',
    authors: 'Yuhong Chen · supervised by Dr. Ji-Jon Sit (NTU Singapore)',
    note: 'Few-shot OOD tree-species detection from 8-band multispectral UAV imagery using CLIP ViT-B/32, sampled-mean multi-view scoring, and learned ensemble overlap reduction (84% OOD accuracy, ROC AUC 0.9271).',
    code: 'https://github.com/ForthgoerGa/Prototypical-Network-Based-Out-of-Distribution-Species-Detection-for-Rainforest',
  },
];
