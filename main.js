// ==========================================================================
// CYBER & DEVOPS 2-IN-1 PORTFOLIO - MAIN LOGIC
// Includes: Three.js Particles, Web Audio Synth, 3D Tilt, Dynamic Reboot
// ==========================================================================

import * as THREE from 'three';

// --- DATA CONFIGURATION ---
const modesData = {
  cyber: {
    status: "CORE SYSTEM: SECURE [SOC OPERATIONAL]",
    title: "CYBER SECURITY",
    subtitle: "Final-year Computer Science student specializing in SOC operations, threat detection, and VAPT fundamentals. Seeking to contribute as an entry-level Security Analyst or Associate.",
    btnPrimary: "Initialize Scan",
    btnSecondary: "Transmit Feed",
    stats: ["8.75", "15", "6"],
    statsLabels: ["B.E. CGPA", "Labs & Tools Tuned", "Accreditations"],
    terminal: {
      title: "manikandan@sec-operations:~",
      lines: [
        { cmd: "whoami", out: "manikandan_s // cyber_soc_vapt_analyst" },
        { cmd: "cat profile.json", out: '{\n  "location": "Coimbatore, India",\n  "education": "B.E. CSE (Cyber Security)",\n  "specialization": ["SOC", "Threat Detection", "VAPT"]\n}' },
        { cmd: "check_status --all", out: "IDS/IPS: ACTIVE\nAuthentication Log Analyzer: TUNED\nOWASP Top 10 Audit: COMPLETE", highlight: true }
      ]
    },
    skills: [
      { category: "VAPT & Security Auditing", icon: "🛡", items: [{ name: "Wireshark & Nmap", lvl: "90%" }, { name: "Burp Suite & OWASP ZAP", lvl: "80%" }, { name: "OpenVAS & Nikto Audit", lvl: "75%" }] },
      { category: "SOC Operations & Monitoring", icon: "👁", items: [{ name: "Log Triage & Analysis", lvl: "85%" }, { name: "Splunk SIEM (Lab familiar)", lvl: "70%" }, { name: "IDS/IPS Tuning (Loki, iptables)", lvl: "80%" }] },
      { category: "Systems & Comms Administration", icon: "⚙", items: [{ name: "Linux System Administration", lvl: "85%" }, { name: "Shell Scripting (Bash)", lvl: "80%" }, { name: "Python Security Automation", lvl: "85%" }] },
      { category: "Core Security Frameworks", icon: "⛓", items: [{ name: "MITRE ATT&CK Framework", lvl: "80%" }, { name: "File Integrity Monitoring", lvl: "85%" }, { name: "TCP/IP & Traffic Analysis", lvl: "80%" }] }
    ],
    projects: [
      { title: "Intrusion Detection & Prevention System", path: "~/cyber-idps", type: "Security Engineering // Defense", desc: "Engineered an agent-based Python IDS/IPS featuring system health and real-time dashboard observability. Automates threat detection on logs/integrity issues and locks out IPs using iptables scripts.", tech: ["Python", "Flask", "iptables", "Linux Administration"], repo: "https://github.com/Manikandan23005/Intrusion-Detection-System" },
      { title: "CI/CD Pipeline Failure Analyzer", path: "~/pipeline-analyzer", type: "Security Observability // Log Triage", desc: "Automated log-triage tool mimicking SOC alerts. Uses Jenkins API endpoints to retrieve active pipeline files, run classifications on failed build stages, and analyze security exposures.", tech: ["Flask", "Python", "SQLite", "Jenkins API", "Docker"], repo: "https://github.com/Manikandan23005/CI-CD-pipeline-Failure-Analyzer" }
    ],
    experience: {
      title: "Cyber Security Work Log",
      icon: "⚡",
      items: [
        { role: "Cybersecurity Intern — Shadow Fox (Aug 2024)", desc: 'Conducted targeted web penetration assessments, discovered infrastructure loopholes, audited systems against OWASP guidelines, and generated remediation templates.', link: "https://www.linkedin.com/posts/manikandan-s-40858b292_shadowfox-cybersecurity-internship-activity-7214978548585877504-bGy0" },
        { role: "Web Development Intern — Codsoft (Aug 2025)", desc: 'Designed clean user flows and debugged responsiveness on client modules. Constructed secure front-end integrations with back-end APIs.', link: "https://www.linkedin.com/posts/manikandan-s-40858b292_codsoft-codsoft-internship-activity-7367191910110670849-jtZP" }
      ]
    },
    certs: [
      { title: "ISC2 Certified in Cybersecurity (CC)", icon: "🔏", org: "ISC2", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_isc2-cybersecurity-cc-activity-7305568326292774912-C4U8" },
      { title: "Network Mastery for Ethical Hackers", icon: "🌐", org: "Udemy", link: "https://drive.google.com/file/d/1RHm8KRb3jcrQJXiqJritGl2xBG2OkHQK/view?usp=sharing" },
      { title: "Linux Fundamentals", icon: "⚙", org: "TCM Security", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_tcmsecurity-cybersecurity-linux-activity-7287784501638840320-oepu" },
      { title: "Database Management System", icon: "📊", org: "NPTEL, IIT Kharagpur (Elite Grade)", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_nptel-siet-dbms-activity-7314315049236406272-w8Za" },
      { title: "Python Certification", icon: "🐍", org: "HackerRank", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_python-hackerrank-activity-7384865475761065984-s-_-" },
      { title: "Java Basic Certification", icon: "☕", org: "HackerRank", link: "https://www.linkedin.com/in/manikandan-s-40858b292/" }
    ],
    contactForm: {
      title: "manikandan@sec-operations:~/comms-link",
      name: "SOURCE_CALLSIGN (Your Name)",
      email: "CALLBACK_BANDWIDTH (Your Email)",
      subject: "SECTOR_CLASSIFICATION (Subject)",
      message: "PAYLOAD_ENCRYPTED (Message)",
      btn: "Inject Signals"
    }
  },
  devops: {
    status: "CLUSTER DEPLOY: RUNNING [GITOPS SYNCHRONIZED]",
    title: "DEVOPS ENGINEER",
    subtitle: "Cloud DevOps-focused final-year student with hands-on experience across the full container/GitOps toolchain (Docker, K8s, Helm, ArgoCD) and AWS cloud infrastructure via Terraform.",
    btnPrimary: "Trigger Pipeline",
    btnSecondary: "Expose Webhook",
    stats: ["8.75", "8", "4"],
    statsLabels: ["B.E. CGPA", "AWS / EKS Services", "Accreditations"],
    terminal: {
      title: "manikandan@devops-cluster:~",
      lines: [
        { cmd: "whoami", out: "manikandan_s // cloud_devops_engineer" },
        { cmd: "kubectl get nodes -o wide", out: "NAME               STATUS   ROLES    AGE   VERSION   EXTERNAL-IP\neks-node-worker1   Ready    <none>   14d   v1.28.2   54.210.12.87\neks-node-worker2   Ready    <none>   14d   v1.28.2   54.210.12.88" },
        { cmd: "argocd app list", out: "NAME             CLUSTER              STATUS      HEALTH\nfailure-analyzer https://kubernetes   Synced      Healthy\nidps-dashboard   https://kubernetes   Synced      Healthy", highlight: true }
      ]
    },
    skills: [
      { category: "GitOps & CI/CD Pipelines", icon: "🖧", items: [{ name: "Git & GitOps Workflow", lvl: "90%" }, { name: "Jenkins & GitHub Actions", lvl: "85%" }, { name: "ArgoCD Automation", lvl: "80%" }] },
      { category: "Containers & K8s", icon: "☸", items: [{ name: "Docker Containerization", lvl: "90%" }, { name: "Kubernetes & EKS Operations", lvl: "80%" }, { name: "Helm Charting", lvl: "75%" }] },
      { category: "Infrastructure as Code", icon: "☁", items: [{ name: "AWS Services Configuration", lvl: "85%" }, { name: "Terraform Provisioning", lvl: "80%" }, { name: "VPC & IAM (IRSA, OIDC)", lvl: "80%" }] },
      { category: "Observability & Automation", icon: "📊", items: [{ name: "Prometheus & Grafana", lvl: "80%" }, { name: "Loki, Tempo & Syslog", lvl: "75%" }, { name: "Bash & Python Automation", lvl: "85%" }] }
    ],
    projects: [
      { title: "CI/CD Pipeline Failure Analyzer", path: "~/devops-analyzer", type: "Automation // CI/CD Observability", desc: "Automated failure analysis system pulling Jenkins build logs. Implements log analytics pipelines to parse error strings, persisting operational history to a SQLite backend with Docker Compose.", tech: ["Python", "Flask", "SQLite", "Jenkins API", "Docker", "Docker Compose"], repo: "https://github.com/Manikandan23005/CI-CD-pipeline-Failure-Analyzer" },
      { title: "Intrusion Detection & Prevention System", path: "~/idps-infra", type: "System Alerting & Orchestration", desc: "Agent-based dashboard monitoring system mirroring production configurations. Automates network rules and service alerting via Python automation, supporting auto-remediation scripts.", tech: ["Python", "Flask", "Linux Admin", "Shell Alerting"], repo: "https://github.com/Manikandan23005/Intrusion-Detection-System" },
      { title: "EKS Cluster & GitOps Infrastructure", path: "~/eks-gitops", type: "Cloud Architecture // Learning", desc: "Deployed and operated practice EKS cluster with ArgoCD (self-heal), ingress-nginx, External Secrets Operator (ESO) and AWS Secrets Manager. Configured IRSA/OIDC for secure, credential-less pod access. Provisioned infra via Terraform.", tech: ["Terraform", "Kubernetes", "AWS EKS", "ArgoCD", "Secrets Manager"], repo: "https://github.com/Manikandan23005" }
    ],
    experience: {
      title: "Cloud & DevOps Practices Log",
      icon: "☸",
      items: [
        { role: "Web Development Intern — Codsoft (Aug 2025)", desc: 'Engineered responsive client modules, integrating front-end systems with backend APIs and streamlining local deployment workflows.', link: "https://www.linkedin.com/posts/manikandan-s-40858b292_codsoft-codsoft-internship-activity-7367191910110670849-jtZP" },
        { role: "Cybersecurity Intern — Shadow Fox (Aug 2024)", desc: 'Discovered security loopholes, implementing a security-first posture when setting up AWS configurations and container isolation policies.', link: "https://www.linkedin.com/posts/manikandan-s-40858b292_shadowfox-cybersecurity-internship-activity-7214978548585877504-bGy0" }
      ]
    },
    certs: [
      { title: "Linux Fundamentals", icon: "⚙", org: "TCM Security", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_tcmsecurity-cybersecurity-linux-activity-7287784501638840320-oepu" },
      { title: "Docker Essentials", icon: "🐳", org: "CognitiveClass.ai", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_docker-devops-containerization-activity-7427072591942664192-Zp9I" },
      { title: "Database Management System", icon: "📊", org: "NPTEL, IIT Kharagpur (Elite Grade)", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_nptel-siet-dbms-activity-7314315049236406272-w8Za" },
      { title: "ISC2 Certified in Cybersecurity (CC)", icon: "🔏", org: "ISC2", link: "https://www.linkedin.com/posts/manikandan-s-40858b292_isc2-cybersecurity-cc-activity-7305568326292774912-C4U8" }
    ],
    contactForm: {
      title: "manikandan@devops-cluster:~/webhook-comms",
      name: "DEVELOPER_ID (Your Name)",
      email: "CALLBACK_ENDPOINT (Your Email)",
      subject: "PIPELINE_STAGE (Subject)",
      message: "BUILD_PARAMETERS (Message)",
      btn: "Trigger Deployment"
    }
  }
};

let currentMode = 'cyber';
let audioMuted = false;
let audioCtx = null;

// --- DYNAMIC AUDIO SYNTH SYSTEM (Web Audio API) ---
function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playSound(type) {
  if (audioMuted) return;
  initAudio();
  
  const now = audioCtx.currentTime;
  
  if (type === 'click') {
    // Cyber blip
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now); // A5
    osc.frequency.exponentialRampToValueAtTime(110, now + 0.1);
    
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 0.1);
  } 
  else if (type === 'hover') {
    // Tiny tick
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, now);
    
    gain.gain.setValueAtTime(0.015, now);
    gain.gain.setValueAtTime(0.001, now + 0.02);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 0.02);
  }
  else if (type === 'reboot') {
    // Frequency sweep + noise
    const bufferSize = audioCtx.sampleRate * 0.4;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    
    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(100, now);
    noiseFilter.frequency.exponentialRampToValueAtTime(8000, now + 0.4);
    
    const osc = audioCtx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.4);
    
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    
    noise.connect(noiseFilter);
    noiseFilter.connect(gain);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    noise.start(now);
    osc.start(now);
    noise.stop(now + 0.4);
    osc.stop(now + 0.4);
  }
  else if (type === 'success') {
    // Cyber chord/arpeggio
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    freqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.05, now + idx * 0.08 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.3);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.3);
    });
  }
  else if (type === 'explosion') {
    // Low frequency thump + short noise
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.25);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
  }
}

// --- INTERACTIVE CUSTOM CURSOR ---
const cursor = document.getElementById('customCursor');
const cursorRing = document.getElementById('customCursorRing');
let cursorX = 0, cursorY = 0;
let ringX = 0, ringY = 0;

window.addEventListener('mousemove', (e) => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;
});

function animateCursor() {
  // Smooth delay trailing for cursor ring
  const dx = cursorX - ringX;
  const dy = cursorY - ringY;
  
  ringX += dx * 0.15;
  ringY += dy * 0.15;
  
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;
  
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Make elements hoverable by custom cursor
function updateCursorHoverables() {
  const interactives = document.querySelectorAll('a, button, select, input, textarea, .mode-toggle-container, .timeline-card, .skill-category-card, .project-card, .cert-card');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('clickable-hover');
      playSound('hover');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('clickable-hover');
    });
    el.addEventListener('click', () => {
      playSound('click');
    });
  });
}

// --- 3D ROTATION TILT ON CARDS ---
function applyTiltEffect() {
  const cards = document.querySelectorAll('[data-tilt]');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      const tiltX = (y / (rect.height / 2)) * -8;
      const tiltY = (x / (rect.width / 2)) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
}

// --- STATS NUMBERS COUNT UP ---
function animateStats() {
  const stats = document.querySelectorAll('.stat-num');
  stats.forEach(stat => {
    const target = parseFloat(stat.getAttribute('data-target'));
    const isFloat = target % 1 !== 0;
    const duration = 1200; // ms
    const startTime = performance.now();
    
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuad
      const easedProgress = progress * (2 - progress);
      const current = target * easedProgress;
      
      if (isFloat) {
        stat.textContent = current.toFixed(2);
      } else {
        stat.textContent = Math.floor(current);
      }
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        stat.textContent = isFloat ? target.toFixed(2) : target;
      }
    }
    
    requestAnimationFrame(update);
  });
}

// --- THREE.JS BACKGROUND SCENE & PARTICLES ---
let scene, camera, renderer;
let cyberParticlesGroup, devopsNetworkGroup;
let clickExplosions = [];

function initThree() {
  const canvas = document.getElementById('three-canvas');
  scene = new THREE.Scene();
  
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.z = 80;
  
  renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  // Create Particle Texture dynamically
  const pTexture = createParticleTexture();
  
  // 1. CYBER PARTICLES SYSTEM (Green falling Matrix rain)
  cyberParticlesGroup = new THREE.Group();
  const cyberCount = 350;
  const cyberGeometry = new THREE.BufferGeometry();
  const cyberPositions = new Float32Array(cyberCount * 3);
  const cyberSpeeds = [];
  
  for (let i = 0; i < cyberCount * 3; i += 3) {
    cyberPositions[i] = (Math.random() - 0.5) * 180;     // X
    cyberPositions[i + 1] = (Math.random() - 0.5) * 150; // Y
    cyberPositions[i + 2] = (Math.random() - 0.5) * 100; // Z
    cyberSpeeds.push(Math.random() * 0.15 + 0.04);
  }
  
  cyberGeometry.setAttribute('position', new THREE.BufferAttribute(cyberPositions, 3));
  const cyberMaterial = new THREE.PointsMaterial({
    color: 0x00ff66,
    size: 0.85,
    map: pTexture,
    transparent: true,
    opacity: 0.35,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  
  const cyberPoints = new THREE.Points(cyberGeometry, cyberMaterial);
  cyberParticlesGroup.add(cyberPoints);
  scene.add(cyberParticlesGroup);
  
  // 2. DEVOPS CONSTELLATION NETWORK SYSTEM (Blue/Orange network nodes and lines)
  devopsNetworkGroup = new THREE.Group();
  const devopsCount = 130;
  const devopsGeometry = new THREE.BufferGeometry();
  const devopsPositions = new Float32Array(devopsCount * 3);
  const devopsVelocities = [];
  
  for (let i = 0; i < devopsCount * 3; i += 3) {
    devopsPositions[i] = (Math.random() - 0.5) * 120;
    devopsPositions[i + 1] = (Math.random() - 0.5) * 120;
    devopsPositions[i + 2] = (Math.random() - 0.5) * 60;
    
    devopsVelocities.push({
      x: (Math.random() - 0.5) * 0.05,
      y: (Math.random() - 0.5) * 0.05,
      z: (Math.random() - 0.5) * 0.05
    });
  }
  
  devopsGeometry.setAttribute('position', new THREE.BufferAttribute(devopsPositions, 3));
  const devopsMaterial = new THREE.PointsMaterial({
    color: 0x00f0ff,
    size: 1.8,
    map: pTexture,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  
  const devopsPoints = new THREE.Points(devopsGeometry, devopsMaterial);
  devopsNetworkGroup.add(devopsPoints);
  
  // Lines connecting DevOps nodes
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00f0ff,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending
  });
  const lineGeom = new THREE.BufferGeometry();
  const linePointsMesh = new THREE.LineSegments(lineGeom, lineMat);
  devopsNetworkGroup.add(linePointsMesh);
  
  scene.add(devopsNetworkGroup);
  
  // Set initial visibility
  devopsNetworkGroup.visible = false;
  
  // Resize handler
  window.addEventListener('resize', onWindowResize);
  
  // Click raycasting to spawn 3D explosion
  window.addEventListener('click', triggerThreeExplosion);
  
  // Render loop
  animateThree();
  
  function animateThree() {
    requestAnimationFrame(animateThree);
    
    const now = performance.now();
    
    // --- CYBER ANIMATION ---
    if (cyberParticlesGroup.visible) {
      const positions = cyberPoints.geometry.attributes.position.array;
      for (let i = 0; i < cyberCount; i++) {
        const yIdx = i * 3 + 1;
        positions[yIdx] -= cyberSpeeds[i];
        // Wrap around
        if (positions[yIdx] < -75) {
          positions[yIdx] = 75;
        }
      }
      cyberPoints.geometry.attributes.position.needsUpdate = true;
      cyberParticlesGroup.rotation.y = Math.sin(now * 0.0001) * 0.15;
    }
    
    // --- DEVOPS ANIMATION ---
    if (devopsNetworkGroup.visible) {
      const positions = devopsPoints.geometry.attributes.position.array;
      const linePositions = [];
      
      for (let i = 0; i < devopsCount; i++) {
        const idx = i * 3;
        // Update position by velocity
        positions[idx] += devopsVelocities[i].x;
        positions[idx + 1] += devopsVelocities[i].y;
        positions[idx + 2] += devopsVelocities[i].z;
        
        // Bounce bounds
        if (Math.abs(positions[idx]) > 60) devopsVelocities[i].x *= -1;
        if (Math.abs(positions[idx + 1]) > 60) devopsVelocities[i].y *= -1;
        if (Math.abs(positions[idx + 2]) > 30) devopsVelocities[i].z *= -1;
      }
      devopsPoints.geometry.attributes.position.needsUpdate = true;
      
      // Connect lines
      for (let i = 0; i < devopsCount; i++) {
        const idxA = i * 3;
        const ax = positions[idxA];
        const ay = positions[idxA + 1];
        const az = positions[idxA + 2];
        
        for (let j = i + 1; j < devopsCount; j++) {
          const idxB = j * 3;
          const bx = positions[idxB];
          const by = positions[idxB + 1];
          const bz = positions[idxB + 2];
          
          const dist = Math.sqrt((ax-bx)**2 + (ay-by)**2 + (az-bz)**2);
          if (dist < 20) {
            linePositions.push(ax, ay, az, bx, by, bz);
          }
        }
      }
      
      lineGeom.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      devopsNetworkGroup.rotation.y = now * 0.00008;
    }
    
    // --- EXPLOSIONS ANIMATION ---
    for (let i = clickExplosions.length - 1; i >= 0; i--) {
      const exp = clickExplosions[i];
      const positions = exp.points.geometry.attributes.position.array;
      
      for (let j = 0; j < exp.count; j++) {
        const idx = j * 3;
        positions[idx] += exp.vels[j].x;
        positions[idx + 1] += exp.vels[j].y;
        positions[idx + 2] += exp.vels[j].z;
        
        // Damping
        exp.vels[j].x *= 0.95;
        exp.vels[j].y *= 0.95;
        exp.vels[j].z *= 0.95;
      }
      
      exp.points.geometry.attributes.position.needsUpdate = true;
      exp.life -= 0.02;
      exp.material.opacity = exp.life;
      
      if (exp.life <= 0) {
        scene.remove(exp.points);
        clickExplosions.splice(i, 1);
      }
    }
    
    renderer.render(scene, camera);
  }
}

// Generate simple white glowing circle canvas texture
function createParticleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');
  
  const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 16);
  
  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Spawns 3D Particle explosion at Raycast intersect
function triggerThreeExplosion(e) {
  // Ignore clicks on links or interactive buttons to avoid excessive visual clutter
  if (e.target.closest('a, button, input, textarea, select, .mode-btn')) return;
  
  playSound('explosion');
  
  // NDC coordinates
  const mouse = new THREE.Vector2();
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  
  // project mouse to Z=0 plane in 3D
  const vector = new THREE.Vector3(mouse.x, mouse.y, 0.5);
  vector.unproject(camera);
  const dir = vector.sub(camera.position).normalize();
  const distance = -camera.position.z / dir.z;
  const pos = camera.position.clone().add(dir.multiplyScalar(distance));
  
  // Create explosion particles
  const count = 35;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const vels = [];
  
  for (let i = 0; i < count; i++) {
    const idx = i * 3;
    positions[idx] = pos.x;
    positions[idx + 1] = pos.y;
    positions[idx + 2] = pos.z;
    
    // Spherical spread speed
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);
    const speed = Math.random() * 0.8 + 0.2;
    
    vels.push({
      x: Math.sin(phi) * Math.cos(theta) * speed,
      y: Math.sin(phi) * Math.sin(theta) * speed,
      z: Math.cos(phi) * speed
    });
  }
  
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  
  const color = currentMode === 'cyber' ? 0x00ff66 : (Math.random() > 0.5 ? 0x00f0ff : 0xff9900);
  const material = new THREE.PointsMaterial({
    color: color,
    size: 1.2,
    map: createParticleTexture(),
    transparent: true,
    opacity: 1.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  
  const points = new THREE.Points(geometry, material);
  scene.add(points);
  
  clickExplosions.push({
    points: points,
    vels: vels,
    count: count,
    life: 1.0,
    material: material
  });
}

// --- CORE MODE SWITCH LOGIC (SYSTEM REBOOT TRANSITION) ---
function switchMode(targetMode) {
  if (targetMode === currentMode) return;
  currentMode = targetMode;
  
  playSound('reboot');
  
  // Show system reboot overlay
  const overlay = document.getElementById('glitchOverlay');
  const consoleLogs = document.getElementById('consoleLogs');
  const progressBar = document.getElementById('consoleProgress');
  
  overlay.classList.add('active');
  progressBar.style.width = '0%';
  consoleLogs.innerHTML = '';
  
  // Boot Logs content
  const bootLines = targetMode === 'cyber' ? [
    "[SYS] INITIATING SECURITY CORE DISCOVERY...",
    "[SYS] LOADING THREAT TRIAGE DATABASE...",
    "[SYS] MOUNTING IPTABLES RULES & LOG ANALYZERS...",
    "[SYS] INTEGRATING VAPT SCANNER ASSETS...",
    "[SUCCESS] CYBER OPERATIONS PORTFOLIO ACTIVE."
  ] : [
    "[SYS] INITIATING GITOPS PIPELINE INITIALIZER...",
    "[SYS] SYNCHRONIZING ARGO-CD METRICS...",
    "[SYS] DEPLOYING AWS SERVICE ROLES FOR PODS...",
    "[SYS] VERIFYING TERRAFORM REGISTRY SHARDS...",
    "[SUCCESS] CLOUD DEVOPS PORTFOLIO ACTIVE."
  ];
  
  let lineIdx = 0;
  let progress = 0;
  
  // Scroll and run progress bar
  const logInterval = setInterval(() => {
    if (lineIdx < bootLines.length) {
      const p = document.createElement('p');
      p.textContent = bootLines[lineIdx];
      consoleLogs.appendChild(p);
      consoleLogs.scrollTop = consoleLogs.scrollHeight;
      lineIdx++;
      
      progress += 20;
      progressBar.style.width = `${progress}%`;
    } else {
      clearInterval(logInterval);
      
      // Update DOM content to reflect chosen mode
      setTimeout(() => {
        applyStateDOM(targetMode);
        overlay.classList.remove('active');
      }, 300);
    }
  }, 180);
}

// Render dynamic contents on Switch State
function applyStateDOM(mode) {
  const data = modesData[mode];
  
  // Update Body Class
  if (mode === 'cyber') {
    document.body.className = 'mode-cyber';
    cyberParticlesGroup.visible = true;
    devopsNetworkGroup.visible = false;
  } else {
    document.body.className = 'mode-devops';
    cyberParticlesGroup.visible = false;
    devopsNetworkGroup.visible = true;
  }
  
  // Update Headers & Logos
  document.getElementById('logoSub').textContent = mode === 'cyber' ? 'SEC // DEVOPS' : 'CLOUD // DEVOPS';
  document.getElementById('systemStatusText').textContent = data.status;
  
  const titleEl = document.getElementById('heroMainTitle');
  titleEl.textContent = data.title;
  titleEl.setAttribute('data-text', data.title);
  
  document.getElementById('heroSubtitle').innerHTML = data.subtitle.replace(
    /(SOC operations|VAPT|containerization|GitOps toolchains|AWS cloud infrastructure)/g, 
    '<span class="highlight">$1</span>'
  );
  
  document.getElementById('heroPrimaryBtn').textContent = data.btnPrimary;
  document.getElementById('heroSecondaryBtn').textContent = data.btnSecondary;
  
  // Stats Counters values and labels
  const stats = [data.stats[0], data.stats[1], data.stats[2]];
  const labels = [data.statsLabels[0], data.statsLabels[1], data.statsLabels[2]];
  const statBoxes = document.querySelectorAll('.stat-box');
  
  statBoxes.forEach((box, i) => {
    const numEl = box.querySelector('.stat-num');
    const lblEl = box.querySelector('.stat-label');
    numEl.textContent = '0';
    numEl.setAttribute('data-target', stats[i]);
    lblEl.textContent = labels[i];
  });
  
  // Re-run counter animation
  animateStats();
  
  // Update Terminal Panel
  document.getElementById('terminalTitle').textContent = data.terminal.title;
  const tBody = document.getElementById('terminalBody');
  tBody.innerHTML = '';
  data.terminal.lines.forEach(l => {
    const p1 = document.createElement('span');
    p1.className = 'term-line';
    p1.innerHTML = `<span class="term-prompt">$ </span><span class="term-cmd">${l.cmd}</span>`;
    tBody.appendChild(p1);
    
    const p2 = document.createElement('span');
    p2.className = `term-out${l.highlight ? ' highlight' : ''}`;
    p2.innerHTML = l.out.replace(/\n/g, '<br>').replace(/\s/g, '&nbsp;');
    tBody.appendChild(p2);
  });
  
  // Update About text & details
  const aboutText = document.getElementById('aboutTextContent');
  if (mode === 'cyber') {
    aboutText.innerHTML = `
      <p>I am a final-year B.E. Computer Science (Cyber Security) student at <strong>Sri Shakthi Institute of Engineering and Technology</strong>. I possess a strong foundation in security protocols, VAPT frameworks, network analysis, and automation scripting.</p>
      <p>Through hands-on system engineering and mock lab configurations, I have focused on intrusion detection mechanisms, automated log analyses, and auditing systems against OWASP Top 10 vulnerabilities.</p>
    `;
  } else {
    aboutText.innerHTML = `
      <p>Focused on Cloud Operations and infrastructure-as-code deployments, I bridge the gap between application developers and core cloud runtime systems. I hold hands-on expertise in containerization (Docker/K8s) and continuous delivery setups.</p>
      <p>My work integrates GitOps paradigms via ArgoCD, infrastructure automation with Terraform, and robust continuous monitoring metrics, all built upon a solid Linux systems background.</p>
    `;
  }
  
  // Update Skills Cards
  const skillsGrid = document.getElementById('skillsGrid');
  skillsGrid.innerHTML = '';
  data.skills.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'skill-category-card';
    card.setAttribute('data-tilt', '');
    
    let listHTML = '';
    cat.items.forEach(item => {
      listHTML += `
        <div class="skill-item">
          <div class="skill-info">
            <span class="skill-name">${item.name}</span>
            <span class="skill-val-pct">${item.lvl}</span>
          </div>
          <div class="skill-bar-outer">
            <div class="skill-bar-inner" data-width="${item.lvl}" style="width: ${item.lvl};"></div>
          </div>
        </div>
      `;
    });
    
    card.innerHTML = `
      <div class="skill-cat-hdr">
        <i>${cat.icon}</i>
        <h3 class="skill-cat-title">${cat.category}</h3>
      </div>
      <div class="skill-list">
        ${listHTML}
      </div>
    `;
    skillsGrid.appendChild(card);
  });
  
  // Update Projects Cards
  const projectsGrid = document.getElementById('projectsGrid');
  projectsGrid.innerHTML = '';
  data.projects.forEach(p => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-tilt', '');
    
    let techBadges = '';
    p.tech.forEach(t => {
      techBadges += `<span class="tech-badge">${t}</span>`;
    });
    
    const localDir = p.title.includes("EKS") ? "file:///home/satoru/Projects" : (p.title.includes("Failure") ? "file:///home/satoru/Projects/CI-CD-pipeline-Failure-Analyzer" : "file:///home/satoru/Projects/hacker-devops-portfolio");
    
    card.innerHTML = `
      <div class="project-terminal-hdr">
        <div class="project-dots"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span></div>
        <span class="project-path">${p.path}</span>
      </div>
      <div class="project-body">
        <span class="project-type">${p.type}</span>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-tech">${techBadges}</div>
        <div class="project-links">
          <a href="${p.repo}" target="_blank" rel="noopener" class="proj-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            GitHub Repo
          </a>
          <a href="${localDir}" class="proj-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
            Local Directory
          </a>
        </div>
      </div>
    `;
    projectsGrid.appendChild(card);
  });
  
  // Update Work Experience details
  document.getElementById('expIcon').textContent = data.experience.icon;
  document.getElementById('expTitle').textContent = data.experience.title;
  
  const expItem1 = document.getElementById('expItem1');
  const expItem2 = document.getElementById('expItem2');
  
  expItem1.querySelector('.practice-item-title').textContent = data.experience.items[0].role;
  expItem1.querySelector('.practice-item-desc').innerHTML = `
    ${data.experience.items[0].desc}
    <a href="${data.experience.items[0].link}" target="_blank" rel="noopener" style="color: var(--accent); text-decoration: none;">[Verification Post ↗]</a>
  `;
  
  expItem2.querySelector('.practice-item-title').textContent = data.experience.items[1].role;
  expItem2.querySelector('.practice-item-desc').innerHTML = `
    ${data.experience.items[1].desc}
    <a href="${data.experience.items[1].link}" target="_blank" rel="noopener" style="color: var(--accent); text-decoration: none;">[Verification Post ↗]</a>
  `;
  
  // Update Certifications cards
  const certsGrid = document.getElementById('certsGrid');
  certsGrid.innerHTML = '';
  data.certs.forEach(c => {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.setAttribute('data-tilt', '');
    
    card.innerHTML = `
      <span class="cert-badge-icon">${c.icon}</span>
      <h3 class="cert-title">${c.title}</h3>
      <div class="cert-org">${c.org}</div>
      <a href="${c.link}" target="_blank" rel="noopener" class="cert-link">Inspect License ↗</a>
    `;
    certsGrid.appendChild(card);
  });
  
  // Update Contact form labels
  document.getElementById('formTerminalTitle').textContent = data.contactForm.title;
  document.getElementById('lblFormName').textContent = data.contactForm.name;
  document.getElementById('lblFormEmail').textContent = data.contactForm.email;
  document.getElementById('lblFormSubject').textContent = data.contactForm.subject;
  document.getElementById('lblFormMessage').textContent = data.contactForm.message;
  document.getElementById('formSubmitBtn').querySelector('span').textContent = data.contactForm.btn;
  
  // Apply tilts and cursor bindings to new dynamically added elements
  applyTiltEffect();
  updateCursorHoverables();
  
  // Glitch transition text effect
  const mainTitle = document.getElementById('heroMainTitle');
  mainTitle.classList.add('glitch-anim');
  setTimeout(() => {
    mainTitle.classList.remove('glitch-anim');
  }, 500);
}

// --- DYNAMIC CONTACT FORM WEBHOOK SIMULATION ---
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const submitBtn = document.getElementById('formSubmitBtn');
  const originalText = submitBtn.querySelector('span').textContent;
  
  // Form submission terminal animation simulation
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';
  
  let ticks = 0;
  const loadLabel = currentMode === 'cyber' ? 'TRANSMITTING_TELEMETRY...' : 'TRIGGERING_PIPELINE...';
  const successLabel = currentMode === 'cyber' ? 'PACKET_INJECTED_SUCCESS' : 'BUILD_STAGE_SUCCESS_200';
  
  const simInterval = setInterval(() => {
    ticks++;
    submitBtn.querySelector('span').textContent = `${loadLabel} [${ticks * 20}%]`;
    playSound('hover');
    
    if (ticks >= 5) {
      clearInterval(simInterval);
      
      playSound('success');
      submitBtn.querySelector('span').textContent = successLabel;
      submitBtn.style.backgroundColor = 'var(--accent-secondary)';
      submitBtn.style.color = '#000';
      submitBtn.style.boxShadow = '0 0 20px var(--accent-secondary)';
      
      setTimeout(() => {
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.backgroundColor = 'var(--accent)';
        submitBtn.style.color = '#000';
        submitBtn.style.boxShadow = 'var(--glow)';
        submitBtn.querySelector('span').textContent = originalText;
      }, 3000);
    }
  }, 350);
});

// --- AUDIO FEED TOGGLE ---
const soundToggle = document.getElementById('soundToggleBtn');
const soundIcon = document.getElementById('soundIcon');
soundToggle.addEventListener('click', () => {
  audioMuted = !audioMuted;
  
  if (audioMuted) {
    soundIcon.innerHTML = `
      <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2"/>
      <path d="M9 9v6h4l5 4V5l-5 4H9z" />
    `;
    soundToggle.style.opacity = '0.5';
  } else {
    soundIcon.innerHTML = `
      <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>
    `;
    soundToggle.style.opacity = '1';
    playSound('click');
  }
});

// --- MOBILE NAV TOGGLE ---
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open');
  navLinks.classList.toggle('active');
  playSound('click');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('open');
    navLinks.classList.remove('active');
    
    // Toggle active link class
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// --- INTERACTIVE MODE TOGGLE BINDINGS ---
const btnCyber = document.getElementById('modeBtnCyber');
const btnDevops = document.getElementById('modeBtnDevops');

btnCyber.addEventListener('click', () => {
  if (currentMode === 'cyber') return;
  btnCyber.classList.add('active');
  btnDevops.classList.remove('active');
  switchMode('cyber');
});

btnDevops.addEventListener('click', () => {
  if (currentMode === 'devops') return;
  btnDevops.classList.add('active');
  btnCyber.classList.remove('active');
  switchMode('devops');
});

// Logo acts as reboot
document.getElementById('navLogo').addEventListener('click', (e) => {
  e.preventDefault();
  playSound('reboot');
  animateStats();
});

// --- INITIALIZATION ---
window.addEventListener('DOMContentLoaded', () => {
  initThree();
  applyTiltEffect();
  updateCursorHoverables();
  animateStats();
});