/* ==========================================================================
   PORTFOLIO DATA CONFIGURATION
   Populated from Ponna Dhana Sree Sushma's resume.
   Projects and photos can be added/updated here anytime.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    monogram: "PS",
    name: "Dhana Sree Sushma",
    fullName: "Ponna Dhana Sree Sushma",
    title: "Engineering <span>electric vehicles</span> &amp; smart BMS systems.",
    subtitle:
      "Electrical & Electronics Engineering undergraduate (2024–Present) interested in Electric Vehicles, Battery Management Systems (BMS), engineering simulation, and IoT-based electrical load management.",
    availability: "EEE Undergrad (2024–Present) • Open to Internships & Projects",
    location: "Andhra Pradesh, India",
    role: "EEE • EV, BMS, Simulation & IoT",
    portraitImage: "pictures/sushma_photo.png",
    portraitAlt: "Ponna Dhana Sree Sushma portrait",
    visualCaption: "Dhana Sree Sushma • EEE",
    email: "sushma549549@gmail.com",
    whatsappNumber: "918919515883",
    web3formsKey: "",
    year: "2026",
    heroStats: [
      { value: "8.0", label: "B.Tech CGPA (Current)" },
      { value: "10th", label: "BAJA E-BAJA 2026" }
    ]
  },

  stackStrip: [
    "Electric Vehicles",
    "Battery Management Systems",
    "MATLAB / Simulink",
    "Ansys Workbench",
    "Ansys Fluent",
    "Ansys MotorCad",
    "PSpice",
    "Arduino IDE",
    "Finite Element Analysis (FEA)",
    "SOC & SOH Estimation",
    "Blynk IoT",
    "Python (Basics)"
  ],

  about: {
    lead: "Ponna Dhana Sree Sushma — focused on Electric Vehicles, Battery Management Systems (BMS), and engineering simulation.",
    body: "Pursuing a Bachelor of Technology in Electrical and Electronics Engineering at Shri Vishnu Engineering College for Women (August 2024 – Present, CGPA: 8.0). Experienced in technical projects involving battery State of Charge and State of Health estimation, EV powertrain integration, and IoT-based electrical load management. A quick learner with strong problem-solving, teamwork, leadership, and communication skills.",
    skills: [
      {
        group: "Engineering Tools",
        items: [
          "MATLAB / Simulink",
          "Ansys Workbench",
          "Ansys Fluent",
          "Ansys MotorCad",
          "PSpice",
          "Arduino IDE"
        ]
      },
      {
        group: "Programming & Soft Skills",
        items: [
          "Python (Basics)",
          "Leadership",
          "Communication",
          "Teamwork",
          "Problem-Solving"
        ]
      }
    ],
    metrics: [
      {
        tag: "PROJECTS",
        value: 4,
        suffix: "",
        label: "Technical Projects",
        detail: "LSTM BMS, E-BAJA ATV, aBAJA autonomous vehicle (ongoing), and Blynk IoT."
      },
      {
        tag: "CREDENTIALS",
        value: 6,
        suffix: "",
        label: "Verified Certifications",
        detail: "NPTEL IIT Kharagpur, Ansys (AICTE & APSCHE), and 3 MathWorks Onramps."
      },
      {
        tag: "NPTEL • ELITE",
        value: 82,
        suffix: "%",
        label: "Introduction to IoT",
        detail: "IIT Kharagpur • 25/25 assignments & 57/75 exam (Silver, 4 credits)."
      },
      {
        tag: "E-BAJA 2026",
        value: 10,
        suffix: "th",
        label: "National Ranking",
        detail: "Team E-Ziba Racers (E75) • 1st Runner Up in Sustainability & Sled Pull."
      }
    ]
  },

  projects: [
    {
      id: "lstm-soc-soh-estimation",
      title: "LSTM-Based SOC & SOH Estimation of Lithium-Ion Batteries",
      category: "EV & Simulation",
      year: "Sep 2026",
      image: "pictures/projects/LSTM_DATA_GRAPHS.jpg",
      galleryLabel: "Plots",
      gallery: [
        {
          label: "Actual vs Predicted SOC",
          src: "pictures/projects/LSTM_DATA_GRAPHS.jpg"
        },
        {
          label: "Training Progress",
          src: "pictures/projects/LSTM_MODEL_TRAINING.jpg"
        }
      ],
      summary:
        "Developed an LSTM-based model in MATLAB using the NASA B0005 battery dataset to estimate the State of Charge (SOC) and State of Health (SOH) of lithium-ion batteries for Battery Management Systems (BMS).",
      metrics: [
        { value: "4.1549", label: "Validation RMSE" },
        { value: "50", label: "Epochs (22,850 Iter.)" },
        { value: "B0005", label: "NASA Battery Dataset" },
        { value: "MATLAB", label: "LR 0.001 • 74m 34s" }
      ],
      highlights: [
        "Performed data preprocessing, Coulomb counting, and capacity-based analysis on the NASA B0005 dataset to prepare lithium-ion battery data for estimation.",
        "Trained an LSTM network in MATLAB for 50 epochs (22,850 iterations, learning rate 0.001) achieving a Validation RMSE of 4.1549.",
        "Compared Actual vs Predicted SOC across 6,000+ test sequence steps to evaluate data-driven estimation for Battery Management Systems (BMS)."
      ],
      tags: ["MATLAB", "LSTM", "NASA B0005", "SOC & SOH", "BMS"],
      accent: "emerald",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "electric-vehicle-ebaja",
      title: "Electric Vehicle E-BAJA",
      category: "EV & Powertrain",
      year: "Jan 2026",
      image: "pictures/Competetion_Phothos/IMG-20260329-WA0003(1).jpg",
      galleryLabel: "Photos",
      gallery: [
        {
          label: "Track Action",
          src: "pictures/Competetion_Phothos/IMG-20260329-WA0003(1).jpg"
        },
        {
          label: "E75 Off-Road",
          src: "pictures/Competetion_Phothos/IMG-20260329-WA0002(1).jpg"
        },
        {
          label: "Rain Shower Test",
          src: "pictures/Competetion_Phothos/IMG-20261224-WA0042.jpg"
        },
        {
          label: "Team Pit (E75)",
          src: "pictures/Competetion_Phothos/IMG-20261224-WA0041.jpg"
        },
        {
          label: "Static Event Pit",
          src: "pictures/Competetion_Phothos/IMG-20261224-WA0043.jpg"
        },
        {
          label: "Award Winners",
          src: "pictures/Competetion_Phothos/IMG-20260112-WA0008.jpg"
        },
        {
          label: "Champions Stage",
          src: "pictures/Competetion_Phothos/IMG-20261224-WA0040.jpg"
        },
        {
          label: "Certificate",
          src: "pictures/Competetion_Phothos/baja_certificate.jpeg"
        }
      ],
      summary:
        "Collaborated on the design optimization, system integration, and validation of an electric all-terrain vehicle (ATV) for BAJA SAEINDIA E-BAJA 2026, securing 10th position.",
      metrics: [
        { value: "10th", label: "E-BAJA 2026 Position" },
        { value: "E75", label: "Team E-Ziba Racers" },
        { value: "Powertrain", label: "Team Role" },
        { value: "Pithampur", label: "Event Venue" }
      ],
      highlights: [
        "Contributed to EV powertrain integration, vehicle design, and system-level validation for the electric ATV.",
        "Collaborated across the team on design optimization and technical documentation for BAJA SAEINDIA E-BAJA.",
        "Secured 10th position in the 2026 BAJA SAEINDIA E-BAJA competition at Pithampur."
      ],
      tags: ["EV Powertrain", "BAJA SAEINDIA", "Design Optimization", "Validation"],
      accent: "sage",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "iot-smart-home-load",
      title: "IoT-Based Smart Home Load Management System",
      category: "IoT & Automation",
      year: "May 2025",
      image: "pictures/projects/IOT%20BASED%20SMART%20LOAD%20HOME%20MANAGEMENT%20SYSTEM.jpeg",
      galleryLabel: "Photos",
      gallery: [
        {
          label: "Hardware Setup",
          src: "pictures/projects/IOT%20BASED%20SMART%20LOAD%20HOME%20MANAGEMENT%20SYSTEM.jpeg"
        },
        {
          label: "Live Blynk Demo",
          src: "pictures/projects/iot_smart_load_live_demo.jpg"
        },
        {
          label: "Blynk App Dashboard",
          src: "pictures/projects/IOT%20BASED%20SMART%20LOAD%20HOME%20MANAGEMENT_MONITORING.jpg"
        }
      ],
      summary:
        "Developed an IoT-based smart load management system using the Blynk platform to remotely monitor and control household electrical loads with real-time energy monitoring.",
      metrics: [
        { value: "Blynk", label: "IoT Platform" },
        { value: "Remote", label: "Load Switching" },
        { value: "Real-Time", label: "Energy Monitoring" },
        { value: "Home", label: "Electrical Loads" }
      ],
      highlights: [
        "Built a connected smart load management setup using the Blynk platform for convenient remote access.",
        "Integrated remote switching to control household electrical loads directly through the dashboard.",
        "Enabled real-time energy monitoring to support effective household electrical load management."
      ],
      tags: ["Blynk IoT", "Arduino IDE", "Load Management", "Real-Time Monitoring"],
      accent: "forest",
      liveUrl: "#contact",
      repoUrl: "#contact"
    },
    {
      id: "abaja-autonomous-vehicle",
      title: "aBAJA — Autonomous Vehicle",
      category: "Autonomous EV",
      year: "Ongoing",
      image: "pictures/projects/aBAJA.jpg",
      summary:
        "Working on an autonomous electric all-terrain vehicle (A13 — Team E-Ziba Racers) for the aBAJA competition track — currently ongoing, building on hands-on E-BAJA vehicle integration experience.",
      metrics: [
        { value: "Ongoing", label: "Project Status" },
        { value: "A13", label: "Team E-Ziba Racers" },
        { value: "aBAJA", label: "Autonomous Track" },
        { value: "SVECW", label: "College Team" }
      ],
      highlights: [
        "Currently under active development as an ongoing autonomous vehicle project for aBAJA (Vehicle A13, Team E-Ziba Racers).",
        "Builds on electric ATV design, integration, and validation experience from BAJA SAEINDIA E-BAJA 2026.",
        "Additional subsystem details, simulation results, and test updates will be added as the project progresses."
      ],
      scopeLabel: "PROJECT STATUS",
      scope: "Ongoing — detailed technical documentation and test milestones will be added as development continues.",
      tags: ["aBAJA", "Autonomous Vehicle", "EV", "Ongoing"],
      accent: "mint",
      liveUrl: "#contact",
      repoUrl: "#contact"
    }
  ],

  services: [
    {
      index: "01",
      title: "EV Powertrain & BMS",
      description:
        "EV powertrain integration, vehicle system validation, and data-driven lithium-ion battery SOC and SOH estimation using MATLAB."
    },
    {
      index: "02",
      title: "Engineering Simulation & CAE",
      description:
        "Structural analysis, Finite Element Analysis (FEA), and Computer-Aided Engineering workflows using Ansys Workbench, Fluent, and MotorCad."
    },
    {
      index: "03",
      title: "Circuit & System Modeling",
      description:
        "Electrical and electronic modeling, simulation, and analysis using MATLAB/Simulink and PSpice."
    },
    {
      index: "04",
      title: "IoT Electrical Load Management",
      description:
        "Connected monitoring and remote switching setups for household electrical loads using Arduino IDE and the Blynk platform."
    }
  ],

  experience: [
    {
      period: "JUL 2026 — OCT 2026",
      credentialType: "NPTEL ELITE + SILVER CERTIFICATION",
      role: "NPTEL Elite Certification — Introduction to Internet of Things",
      company: "IIT Kharagpur • SWAYAM / MoE (12 Weeks • 4 Credits • 82% Elite)",
      summary:
        "Completed the 12-week proctored certification by IIT Kharagpur (MoE, Govt. of India) covering IoT architecture, sensors, communication protocols, and embedded connectivity — scoring a perfect 25/25 in online assignments and 82% consolidated (Elite + Silver) among 82,864 registered candidates.",
      metrics: [
        { value: "82%", label: "Consolidated (Elite)" },
        { value: "25/25", label: "Online Assignments" },
        { value: "57/75", label: "Proctored Exam" },
        { value: "4 Credits", label: "12 Weeks • 82,864 Peers" }
      ],
      certificates: [
        {
          label: "NPTEL Elite • IIT Kharagpur",
          title: "NPTEL Online Certification — Introduction to Internet of Things (Elite + Silver)",
          issuer: "IIT Kharagpur (SWAYAM / MoE)",
          certId: "NPTEL26CS161S472000420",
          issued: "Jul–Oct 2026",
          src: "pictures/Internships/NPTEL_Certificate.jpg"
        }
      ]
    },
    {
      period: "JAN 2026 — MAR 2026",
      credentialType: "INTERNSHIP CREDENTIAL",
      role: "Ansys Structural Analysis Intern",
      company: "AICTE–EduSkills (Grade O) • APSCHE (120 Hours)",
      summary:
        "Completed the 10-week Structural Analysis Virtual Internship (Grade O — Outstanding) supported by Ansys (part of Synopsys) and the 120-hour APSCHE–EduSkills short-term internship. Studied structural analysis, evaluating behavior under different loading conditions, and Computer-Aided Engineering (CAE) using Ansys Workbench and Finite Element Analysis (FEA).",
      certificates: [
        {
          label: "AICTE–EduSkills (Grade O)",
          title: "Certificate of Virtual Internship — Structural Analysis (10 Weeks, Grade O)",
          issuer: "AICTE, EduSkills & Ansys (part of Synopsys)",
          certId: "4e71825715310625c297",
          issued: "Jan–Mar 2026",
          src: "pictures/Internships/ansys_structural_analysis_virtual_internship.jpg"
        },
        {
          label: "APSCHE × EduSkills (120 Hrs)",
          title: "Certificate of Completion — Ansys Structural Analysis Short-Term Internship",
          issuer: "APSCHE & EduSkills",
          certId: "G50GVZQIA8RW",
          issued: "31 Mar 2026",
          src: "pictures/Internships/ansys_structural_analysis_certificate.jpg"
        }
      ]
    },
    {
      period: "DEC 2025 — FEB 2026",
      credentialType: "MATHWORKS CERTIFICATION",
      role: "MATLAB, Simulink & Simscape Onramp Certifications",
      company: "MathWorks Training Services (100% Completed)",
      summary:
        "Completed three self-paced hands-on MathWorks Training Services courses covering MATLAB fundamentals, Simulink block-diagram modeling, and Simscape physical system simulation.",
      certificates: [
        {
          label: "MATLAB Onramp",
          title: "Course Completion Certificate — MATLAB Onramp (100%)",
          issuer: "MathWorks Training Services",
          meta: "100% Completed • 15 Dec 2025",
          issued: "15 Dec 2025",
          src: "pictures/certifications/Screenshot_20251215_223733_Chrome.jpg"
        },
        {
          label: "Simulink Onramp",
          title: "Course Completion Certificate — Simulink Onramp (100%)",
          issuer: "MathWorks Training Services",
          meta: "100% Completed • 24 Feb 2026",
          issued: "24 Feb 2026",
          src: "pictures/certifications/IMG-20261225-WA0005.jpg"
        },
        {
          label: "Simscape Onramp",
          title: "Course Completion Certificate — Simscape Onramp (100%)",
          issuer: "MathWorks Training Services",
          meta: "100% Completed • 27 Feb 2026",
          issued: "27 Feb 2026",
          src: "pictures/certifications/IMG-20261225-WA0004.jpg"
        }
      ]
    },
    {
      period: "AUG 2024 — PRESENT",
      role: "B.Tech in Electrical & Electronics Engineering",
      company: "Shri Vishnu Engineering College for Women • CGPA: 8.0",
      summary:
        "Undergraduate program focused on Electrical and Electronics Engineering, electric vehicles, BMS, and simulation. Serving as Class Representative (CR) in the EEE Department and Powertrain Member for BAJA SAEINDIA."
    },
    {
      period: "JUN 2022 — MAY 2024",
      role: "Intermediate (MPC)",
      company: "Sasi Junior College • Percentage: 91.8%",
      summary:
        "Completed higher secondary education in Mathematics, Physics, and Chemistry (MPC)."
    },
    {
      period: "APR 2021 — MAR 2022",
      role: "Secondary School (CBSE)",
      company: "Vivekananda E M High School • Percentage: 85%",
      summary:
        "Completed Class X under the Central Board of Secondary Education (CBSE) curriculum."
    }
  ],

  achievements: [
    {
      badge: "2ND PRIZE",
      year: "19 SEP 2026",
      title: "Spark to Speech — Illuminaries",
      description: "Won second prize in the Spark to Speech competition organized by Illuminaries Association, SVECW EEE.",
      certificate: {
        label: "Certificate & Trophy",
        title: "II Prize — Spark to Speech (Illuminaries Association, SVECW)",
        issuer: "Dept. of EEE, Shri Vishnu Engineering College for Women",
        issued: "19 Sep 2026",
        src: "pictures/certifications/spark_to_speech_upright.jpg"
      }
    },
    {
      badge: "10TH POSITION",
      year: "JAN 2026",
      title: "BAJA SAEINDIA E-BAJA",
      description: "Secured 10th position in the BAJA SAEINDIA 2026 E-BAJA Physical Round held at NATRAX, Pithampur (7–11 Jan 2026).",
      certificate: {
        label: "Participation Certificate",
        title: "Certificate of Participation — BAJA SAEINDIA 2026 eBAJA Physical Round",
        issuer: "SAEINDIA • NATRAX, Pithampur, MP",
        issued: "7–11 Jan 2026",
        src: "pictures/Competetion_Phothos/baja_certificate.jpeg"
      }
    },
    {
      badge: "2ND PRIZE",
      year: "17 DEC 2025",
      title: "Illuminaries Project Competition",
      description: "Won second prize in the Project Competition organized by Illuminaries Association, SVECW EEE.",
      certificate: {
        label: "Award Certificate",
        title: "II Prize — Project Competition (Illuminaries Association, SVECW)",
        issuer: "Dept. of EEE, Shri Vishnu Engineering College for Women",
        issued: "17 Dec 2025",
        src: "pictures/certifications/project competition.jpg"
      }
    },
    {
      badge: "SPECIAL PRIZE",
      year: "SEP–NOV 2025",
      title: "PROTOPLANET Makeathon (VIT-AP & NITW)",
      description: "Won Special Prize at the Regional Round at VIT-AP University (27 Sep 2025) and competed in the Final Round at NIT Warangal (1 Nov 2025) — IET Hyderabad Local Network.",
      certificate: {
        label: "Regional & Final Certificates",
        title: "Special Prize (VIT-AP Regional Round) & Final Round (NIT Warangal) — PROTOPLANET",
        issuer: "IET Hyderabad Local Network • VIT-AP & NIT Warangal",
        issued: "Sep–Nov 2025",
        src: "pictures/certifications/protoplanet.jpg"
      }
    },
    {
      badge: "LEADERSHIP",
      year: "EEE DEPT",
      title: "Class Representative (CR)",
      description: "Serving as Class Representative (CR) for the Electrical and Electronics Engineering Department."
    },
    {
      badge: "LEADERSHIP",
      year: "E-BAJA",
      title: "Powertrain Member — BAJA SAEINDIA",
      description: "Contributing as a Powertrain Member in the BAJA SAEINDIA electric all-terrain vehicle team."
    }
  ],

  testimonial: {
    quote:
      "“Delay and Cyberattack Resilience of Coordinated PSS–Virtual Inertia Control in Low-Inertia Power Systems”",
    author: "Research Paper — Communicated for Publication",
    role: "Ponna Dhana Sree Sushma • Power Systems, Control & Cyber-Physical Resilience"
  },

  socials: [
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/dhana-sree-sushma-887917384"
    },
    {
      label: "Email",
      url: "mailto:sushma549549@gmail.com"
    },
    {
      label: "Phone: +91 89195 15883",
      url: "tel:+918919515883"
    }
  ]
};
