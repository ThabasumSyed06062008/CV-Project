/**
 * CV IntegrityGuard - Central Defence Mock Data Store
 * Realistic datasets, AI models, inference records, blockchain ledger,
 * contributor profiles, and audit log history for Phase 1.
 */

const MockData = {
  // Global System Metrics
  stats: {
    totalDatasets: 156,
    verifiedModels: 48,
    inferenceRecords: 24912,
    verifiedAssets: 99.4,
    tamperedAssets: 3,
    blockchainTransactions: 68142,
    contributors: 32,
    integrityPercentage: 99.82,
    networkNodes: 28,
    blockHeight: 4914,
    averageLatencyMs: 14.2
  },

  // Datasets Registry
  datasets: [
    {
      id: "DS-FLIR-0941",
      fileName: "ds-flir-tactical-night-v4.tar.gz",
      type: "FLIR Thermal IR",
      size: "14.2 GB",
      contributor: "DRDO Tactical Vision Lab",
      contributorClearance: "LEVEL 5 - TOP SECRET",
      hash: "8f43be71c99026338b556f0814a6e01a88b56d35368a1d7f12e8412e612bbd89",
      date: "2026-09-08 14:22:10",
      status: "VERIFIED",
      records: 45000,
      merkleRoot: "0x3ab89c2...41de",
      verifiedBy: "Consensus Node 04"
    },
    {
      id: "DS-BORDER-1022",
      fileName: "border-cctv-perimeter-2026.h265",
      type: "Infrared Video Stream",
      size: "42.8 GB",
      contributor: "NorthCom Border Guard AI",
      contributorClearance: "LEVEL 4 - SECRET",
      hash: "e5a31b489d2c184065f422e1ab788c035619bc94723018ea3391d4e0a4f59c11",
      date: "2026-09-07 19:40:02",
      status: "VERIFIED",
      records: 128000,
      merkleRoot: "0x77cf91a...8902",
      verifiedBy: "Consensus Node 01"
    },
    {
      id: "DS-RUNWAY-0348",
      fileName: "coco_aerial_runway_recon_v2.json",
      type: "COCO Annotations",
      size: "840 MB",
      contributor: "AeroRecon AI Directorate",
      contributorClearance: "LEVEL 4 - SECRET",
      hash: "a490d1f7c8911470ef53bc77890a21cf452179813de25439a061b4028fa1548b",
      date: "2026-09-06 11:15:33",
      status: "VERIFIED",
      records: 18450,
      merkleRoot: "0x12bb491...cc12",
      verifiedBy: "Consensus Node 07"
    },
    {
      id: "DS-SAR-0891",
      fileName: "maritime_sar_synthetic_v3.h5",
      type: "SAR Synthetic Radar",
      size: "26.5 GB",
      contributor: "Naval Cyber AI Command",
      contributorClearance: "LEVEL 5 - TOP SECRET",
      hash: "7c129e4b6028a349bc9171f845021ed9033481aa128e4529f76a34d09210a45e",
      date: "2026-09-05 09:30:45",
      status: "VERIFIED",
      records: 62000,
      merkleRoot: "0x9901ac8...e531",
      verifiedBy: "Consensus Node 02"
    },
    {
      id: "DS-CAMO-0199",
      fileName: "ground_camo_personnel_masks.zip",
      type: "Segmentation Masks",
      size: "5.8 GB",
      contributor: "Frontier Defence Research",
      contributorClearance: "LEVEL 3 - CONFIDENTIAL",
      hash: "6b3f990145a8de726b1c43099aa123891456bc992211e0954b810935cf91280a",
      date: "2026-09-04 16:55:18",
      status: "TAMPER DETECTED",
      records: 9200,
      merkleRoot: "MISMATCH_DETECTED",
      verifiedBy: "Audit Node Flagged"
    },
    {
      id: "DS-CUAS-0782",
      fileName: "cuas_drone_trajectories.parquet",
      type: "Sensor Telemetry",
      size: "1.4 GB",
      contributor: "SkyGuard Counter-Drone Unit",
      contributorClearance: "LEVEL 4 - SECRET",
      hash: "9317ab770921ec5418b7654a90812cf64019be7402a559814cc9021bde44109f",
      date: "2026-09-03 21:04:19",
      status: "VERIFIED",
      records: 310000,
      merkleRoot: "0x44fa709...b780",
      verifiedBy: "Consensus Node 05"
    },
    {
      id: "DS-SAT-0519",
      fileName: "landsat_defense_multispectral_q9.tif",
      type: "GeoTIFF Satellite",
      size: "18.9 GB",
      contributor: "Space Applications Centre",
      contributorClearance: "LEVEL 5 - TOP SECRET",
      hash: "d41289cf00192ba87635c1044a7281e4b901a88463e201bcf5594029e8174512",
      date: "2026-09-02 08:12:40",
      status: "VERIFIED",
      records: 1200,
      merkleRoot: "0x89ab723...01cd",
      verifiedBy: "Consensus Node 03"
    },
    {
      id: "DS-UGV-0402",
      fileName: "ugv_lidar_velodyne32_cloud.pcd",
      type: "3D Point Cloud",
      size: "8.2 GB",
      contributor: "DRDO Armoured Vehicles AI",
      contributorClearance: "LEVEL 4 - SECRET",
      hash: "3189fa45cc7102e88a914352b09071c35189bc9042e12891fa024519bc88a149",
      date: "2026-09-01 13:48:55",
      status: "PENDING",
      records: 15400,
      merkleRoot: "AWAITING_CONSENSUS",
      verifiedBy: "Pending Verification"
    }
  ],

  // Model Registry
  models: [
    {
      id: "MDL-YOLO-082",
      name: "YOLOv8x-MilDefense-FLIR",
      version: "v3.2.0",
      architecture: "YOLOv8-DeepDark-Backbone",
      parameters: "68.2M",
      contributor: "DRDO Tactical Vision Lab",
      hash: "3e59a1042781bcf7990145da8125439a061b4028fa1548ba490d1f7c8911470e",
      date: "2026-09-07 10:14:22",
      status: "ACTIVE_VERIFIED",
      accuracy: "96.4% mAP50-95",
      inferenceLatency: "14ms",
      framework: "PyTorch / ONNX TensorRT"
    },
    {
      id: "MDL-AERIAL-015",
      name: "ResNet50-AerialTarget-Recon",
      version: "v2.1.4",
      architecture: "ResNet-50 Feature Pyramid",
      parameters: "25.6M",
      contributor: "AeroRecon AI Directorate",
      hash: "b790412853ec019ab7654a90812cf64019be7402a559814cc9021bde44109f93",
      date: "2026-09-05 18:22:45",
      status: "ACTIVE_VERIFIED",
      accuracy: "94.8% Top-1",
      inferenceLatency: "9ms",
      framework: "TensorFlow / OpenVINO"
    },
    {
      id: "MDL-SAM-099",
      name: "SAM-TargetSegmenter-Mil",
      version: "v1.0.2",
      architecture: "Vision Transformer ViT-H",
      parameters: "350.0M",
      contributor: "Frontier Defence Research",
      hash: "55a10935cf91280a6b3f990145a8de726b1c43099aa123891456bc992211e095",
      date: "2026-09-04 15:40:11",
      status: "QUARANTINED",
      accuracy: "87.1% IoU (FLAGGED)",
      inferenceLatency: "65ms",
      framework: "PyTorch DeepSpeed"
    },
    {
      id: "MDL-EDGE-033",
      name: "MobileNetV3-EdgeSecure-FLIR",
      version: "v4.0.1",
      architecture: "MobileNetV3-Small-SSD",
      parameters: "5.4M",
      contributor: "Tactical Sensor Directorate",
      hash: "9901ac8e53189fc7c129e4b6028a349bc9171f845021ed9033481aa128e4529f",
      date: "2026-09-02 11:08:30",
      status: "ACTIVE_VERIFIED",
      accuracy: "91.2% mAP50",
      inferenceLatency: "4.8ms (NPU)",
      framework: "TFLite / Coral Micro"
    },
    {
      id: "MDL-DEEPLAB-044",
      name: "DeepLabV3-CamouflageBreaker",
      version: "v1.8.0",
      architecture: "DeepLabV3+ ResNeSt",
      parameters: "54.1M",
      contributor: "DRDO Armoured Vehicles AI",
      hash: "89ab72301cde5a31b489d2c184065f422e1ab788c035619bc94723018ea3391d",
      date: "2026-08-29 16:35:12",
      status: "ACTIVE_VERIFIED",
      accuracy: "93.5% mIoU",
      inferenceLatency: "22ms",
      framework: "PyTorch"
    },
    {
      id: "MDL-TRACK-019",
      name: "DroneTrack-KalmanYOLO",
      version: "v2.5.0",
      architecture: "YOLOv8-ByteTrack Hybrid",
      parameters: "18.9M",
      contributor: "SkyGuard Counter-Drone Unit",
      hash: "44fa709b78018e45d41289cf00192ba87635c1044a7281e4b901a88463e201bc",
      date: "2026-08-26 09:20:00",
      status: "PENDING_AUDIT",
      accuracy: "92.0% MOTA",
      inferenceLatency: "11ms",
      framework: "TensorRT C++"
    }
  ],

  // Pre-configured CV Inference Demonstration Scenarios
  inferenceScenarios: {
    flir_drone: {
      id: "SCENARIO-FLIR",
      title: "Night Reconnaissance - FLIR Thermal IR",
      modelId: "MDL-YOLO-082",
      modelName: "YOLOv8x-MilDefense-FLIR v3.2.0",
      modelHash: "3e59a1042781bcf7990145da8125439a061b4028fa1548ba490d1f7c8911470e",
      imageDescription: "High-altitude unmanned drone FLIR surveillance over perimeter sector Alpha-4.",
      detections: [
        { label: "ARMORED BTR-80", confidence: 97.8, box: [120, 160, 210, 120], color: "#00f0ff" },
        { label: "PERSONNEL (CAMO)", confidence: 94.5, box: [380, 210, 45, 80], color: "#10b981" },
        { label: "PERSONNEL (SENTRY)", confidence: 91.2, box: [440, 215, 40, 75], color: "#10b981" },
        { label: "CONCEALED CACHE", confidence: 88.6, box: [520, 260, 95, 60], color: "#f59e0b" }
      ],
      inputImageHash: "4b912a78e100f91a27b841a052e46890cb15a99026338b556f0814a6e01a88b5",
      outputTensorHash: "fa7129bc84019be7402a559814cc9021bde44109f9317ab770921ec5418b7654",
      ledgerTxId: "0x89f41b2289c091a78912e452179813de25439a06",
      status: "INTEGRITY_VERIFIED",
      verificationDetail: "Model weights hash matches registered defense state. Output tensor hash notarized on block #4912."
    },
    border_breach: {
      id: "SCENARIO-BORDER",
      title: "Perimeter Breach Surveillance - Border CCTV",
      modelId: "MDL-AERIAL-015",
      modelName: "ResNet50-AerialTarget-Recon v2.1.4",
      modelHash: "b790412853ec019ab7654a90812cf64019be7402a559814cc9021bde44109f93",
      imageDescription: "Optical & NIR perimeter sensors along border security fence grid Bravo.",
      detections: [
        { label: "UNAUTHORIZED INTRUDER", confidence: 96.2, box: [240, 180, 60, 130], color: "#f43f5e" },
        { label: "BREACH TOOLKIT", confidence: 89.4, box: [315, 270, 45, 35], color: "#f59e0b" },
        { label: "PERIMETER SENSOR 09", confidence: 99.1, box: [80, 90, 50, 90], color: "#00f0ff" }
      ],
      inputImageHash: "18ea3391d4e0a4f59c11e5a31b489d2c184065f422e1ab788c035619bc947230",
      outputTensorHash: "612bbd898f43be71c99026338b556f0814a6e01a88b56d35368a1d7f12e8412e",
      ledgerTxId: "0x3e18a990bc12841ec709b78018e45d41289cf001",
      status: "INTEGRITY_VERIFIED",
      verificationDetail: "Inference weights and prediction tensor cryptographic hashes match ledger state."
    },
    aerial_recon: {
      id: "SCENARIO-AERIAL",
      title: "Airbase Aerial Satellite Reconnaissance",
      modelId: "MDL-SAM-099",
      modelName: "SAM-TargetSegmenter-Mil v1.0.2 (FLAGGED)",
      modelHash: "55a10935cf91280a6b3f990145a8de726b1c43099aa123891456bc992211e095",
      imageDescription: "High-resolution satellite overhead imagery over forward operational airfield.",
      detections: [
        { label: "FIGHTER JET SU-30", confidence: 76.4, box: [180, 140, 160, 140], color: "#f43f5e" },
        { label: "FUEL TANK TRUCK", confidence: 68.1, box: [410, 200, 90, 50], color: "#f43f5e" },
        { label: "HARDENED HANGAR", confidence: 71.5, box: [510, 90, 120, 110], color: "#f59e0b" }
      ],
      inputImageHash: "d41289cf00192ba87635c1044a7281e4b901a88463e201bcf5594029e8174512",
      outputTensorHash: "MISMATCH_HASH_3389a01cf98412b509312ab781c994021ef9a128",
      ledgerTxId: "0xFLAGGED_UNVERIFIED_HASH_ANOMALY",
      status: "TAMPER_DETECTED",
      verificationDetail: "WARNING: Inference tensor hash does NOT match registered model checkpoint! Potential adversarial weight injection detected."
    }
  },

  // Blockchain Ledger Blocks
  ledgerBlocks: [
    {
      height: 4914,
      hash: "0x89fc32a104b771e491bc0192ea3391d4e0a4f59c11e5a31b489d2c184065f422",
      prevHash: "0x7701ab924e5021ed9033481aa128e4529f76a34d09210a45e7c129e4b6028a34",
      merkleRoot: "0x12bb491cc1289ab72301cde5a31b489d2c184065f422e1ab788c035619bc9472",
      txCount: 8,
      timestamp: "2026-09-10 14:48:12",
      validator: "Consensus-Node-Alpha (DRDO Cyber Wing)",
      gasUsed: "142,590 gwei"
    },
    {
      height: 4913,
      hash: "0x7701ab924e5021ed9033481aa128e4529f76a34d09210a45e7c129e4b6028a34",
      prevHash: "0x5439a061b4028fa1548ba490d1f7c8911470ef53bc77890a21cf452179813de2",
      merkleRoot: "0x3ab89c241de9901ac8e53189fc7c129e4b6028a349bc9171f845021ed9033481",
      txCount: 14,
      timestamp: "2026-09-10 14:45:00",
      validator: "Consensus-Node-Beta (Naval Cyber Command)",
      gasUsed: "210,880 gwei"
    },
    {
      height: 4912,
      hash: "0x5439a061b4028fa1548ba490d1f7c8911470ef53bc77890a21cf452179813de2",
      prevHash: "0x31019be7402a559814cc9021bde44109f9317ab770921ec5418b7654a90812cf",
      merkleRoot: "0x44fa709b78018e45d41289cf00192ba87635c1044a7281e4b901a88463e201bc",
      txCount: 11,
      timestamp: "2026-09-10 14:41:28",
      validator: "Consensus-Node-Gamma (AeroRecon Lab)",
      gasUsed: "189,400 gwei"
    }
  ],

  // Blockchain Ledger Transactions
  ledgerTransactions: [
    {
      txId: "0x7f48b192c0192ea3391d4e0a4f59c11e5a31b489",
      assetId: "DS-FLIR-0941",
      assetName: "ds-flir-tactical-night-v4.tar.gz",
      hash: "8f43be71c99026338b556f0814a6e01a88b56d35368a1d7f12e8412e612bbd89",
      contributor: "DRDO Tactical Vision Lab",
      block: 4914,
      timestamp: "2026-09-10 14:48:12",
      type: "DATASET_REGISTRATION",
      status: "COMMITTED"
    },
    {
      txId: "0x89f41b2289c091a78912e452179813de25439a06",
      assetId: "INF-REC-9941",
      assetName: "YOLOv8x Inference FLIR Alpha-4",
      hash: "fa7129bc84019be7402a559814cc9021bde44109f9317ab770921ec5418b7654",
      contributor: "Consensus Node 04",
      block: 4913,
      timestamp: "2026-09-10 14:44:19",
      type: "INFERENCE_VERIFICATION",
      status: "COMMITTED"
    },
    {
      txId: "0x12ae8901bc78912cf452179813de25439a061b40",
      assetId: "MDL-YOLO-082",
      assetName: "YOLOv8x-MilDefense-FLIR v3.2.0",
      hash: "3e59a1042781bcf7990145da8125439a061b4028fa1548ba490d1f7c8911470e",
      contributor: "DRDO Tactical Vision Lab",
      block: 4912,
      timestamp: "2026-09-10 14:40:02",
      type: "MODEL_CHECKPOINT_SEAL",
      status: "COMMITTED"
    },
    {
      txId: "0x99104bc12841ec709b78018e45d41289cf00192b",
      assetId: "DS-BORDER-1022",
      assetName: "border-cctv-perimeter-2026.h265",
      hash: "e5a31b489d2c184065f422e1ab788c035619bc94723018ea3391d4e0a4f59c11",
      contributor: "NorthCom Border Guard AI",
      block: 4911,
      timestamp: "2026-09-10 14:35:10",
      type: "DATASET_REGISTRATION",
      status: "COMMITTED"
    },
    {
      txId: "0x44fa709b78018e45d41289cf00192ba87635c104",
      assetId: "DS-CAMO-0199",
      assetName: "ground_camo_personnel_masks.zip",
      hash: "6b3f990145a8de726b1c43099aa123891456bc992211e0954b810935cf91280a",
      contributor: "Frontier Defence Research",
      block: 4910,
      timestamp: "2026-09-10 14:15:22",
      type: "TAMPER_ALERT_FLAG",
      status: "FLAGGED_TAMPER"
    },
    {
      txId: "0x3ab89c241de9901ac8e53189fc7c129e4b6028a3",
      assetId: "MDL-AERIAL-015",
      assetName: "ResNet50-AerialTarget-Recon v2.1.4",
      hash: "b790412853ec019ab7654a90812cf64019be7402a559814cc9021bde44109f93",
      contributor: "AeroRecon AI Directorate",
      block: 4909,
      timestamp: "2026-09-10 13:58:40",
      type: "MODEL_CHECKPOINT_SEAL",
      status: "COMMITTED"
    }
  ],

  // Contributors Profiles
  contributors: [
    {
      id: "CTR-DRDO-01",
      name: "DRDO Tactical Vision Lab",
      organization: "Defence Research & Development Organisation",
      location: "Bengaluru, Defence Avionics Cluster",
      clearance: "LEVEL 5 - TOP SECRET",
      clearanceLevel: 5,
      reputationScore: 99.8,
      datasetsContributed: 42,
      modelsVerified: 14,
      totalInferencesValidated: 9400,
      activeSince: "2024-03-12",
      publicKey: "0x04bf912a78e100f91a27b841a052e46890cb15a99026338b556f0814a6e01a88",
      status: "ACTIVE_VERIFIED",
      role: "Lead Defense AI Developer"
    },
    {
      id: "CTR-AERO-04",
      name: "AeroRecon AI Directorate",
      organization: "Air Force Intelligence Center",
      location: "Air Force Station Hindan",
      clearance: "LEVEL 4 - SECRET",
      clearanceLevel: 4,
      reputationScore: 98.6,
      datasetsContributed: 28,
      modelsVerified: 9,
      totalInferencesValidated: 5120,
      activeSince: "2024-07-19",
      publicKey: "0x0489cf00192ba87635c1044a7281e4b901a88463e201bcf5594029e8174512b9",
      status: "ACTIVE_VERIFIED",
      role: "Aerial Reconnaissance Contributor"
    },
    {
      id: "CTR-NORTH-09",
      name: "NorthCom Border Guard AI",
      organization: "Northern Border Security Command",
      location: "Udhampur Sector",
      clearance: "LEVEL 4 - SECRET",
      clearanceLevel: 4,
      reputationScore: 97.4,
      datasetsContributed: 35,
      modelsVerified: 6,
      totalInferencesValidated: 4200,
      activeSince: "2024-11-04",
      publicKey: "0x0418ea3391d4e0a4f59c11e5a31b489d2c184065f422e1ab788c035619bc9472",
      status: "ACTIVE_VERIFIED",
      role: "Perimeter Video Sensor Provider"
    },
    {
      id: "CTR-NAV-02",
      name: "Naval Cyber AI Command",
      organization: "Naval Operations & Intelligence",
      location: "Visakhapatnam Naval Base",
      clearance: "LEVEL 5 - TOP SECRET",
      clearanceLevel: 5,
      reputationScore: 99.1,
      datasetsContributed: 22,
      modelsVerified: 11,
      totalInferencesValidated: 3850,
      activeSince: "2024-05-18",
      publicKey: "0x047c129e4b6028a349bc9171f845021ed9033481aa128e4529f76a34d09210a4",
      status: "ACTIVE_VERIFIED",
      role: "Maritime SAR Radar Analyst"
    },
    {
      id: "CTR-SKY-07",
      name: "SkyGuard Counter-Drone Unit",
      organization: "Air Defence Tactical Command",
      location: "Gwalior Air Base",
      clearance: "LEVEL 4 - SECRET",
      clearanceLevel: 4,
      reputationScore: 96.9,
      datasetsContributed: 19,
      modelsVerified: 5,
      totalInferencesValidated: 1940,
      activeSince: "2025-01-10",
      publicKey: "0x0444fa709b78018e45d41289cf00192ba87635c1044a7281e4b901a88463e201",
      status: "ACTIVE_VERIFIED",
      role: "C-UAS Sensor & Tracking Node"
    },
    {
      id: "CTR-FRONTIER-11",
      name: "Frontier Defence Research",
      organization: "Contracted Advanced AI Consortium",
      location: "Hyderabad Defense Corridor",
      clearance: "LEVEL 3 - CONFIDENTIAL",
      clearanceLevel: 3,
      reputationScore: 91.2,
      datasetsContributed: 10,
      modelsVerified: 3,
      totalInferencesValidated: 402,
      activeSince: "2025-06-22",
      publicKey: "0x046b3f990145a8de726b1c43099aa123891456bc992211e0954b810935cf9128",
      status: "UNDER_AUDIT",
      role: "External AI Contractor (Quarantined)"
    }
  ],

  // Audit Log History (Chronological security events)
  auditLogs: [
    {
      id: "AUD-2026-9041",
      timestamp: "2026-09-10 14:48:12",
      eventType: "DATASET_REGISTERED",
      eventCode: "EVT_DS_SEAL",
      severity: "SUCCESS",
      actor: "DRDO Tactical Vision Lab (IP: 10.42.0.18)",
      target: "DS-FLIR-0941",
      details: "SHA-256 hash verified and notarized to Block #4914. Merkle proof confirmed.",
      txHash: "0x7f48b192c0192ea3391d4e0a4f59c11e5a31b489"
    },
    {
      id: "AUD-2026-9040",
      timestamp: "2026-09-10 14:44:19",
      eventType: "INFERENCE_INTEGRITY_SEAL",
      eventCode: "EVT_INF_VERIFIED",
      severity: "SUCCESS",
      actor: "Consensus Node 04 (DRDO Cluster)",
      target: "INF-REC-9941",
      details: "Target detection output tensor cryptographically sealed against model YOLOv8x-MilDefense.",
      txHash: "0x89f41b2289c091a78912e452179813de25439a06"
    },
    {
      id: "AUD-2026-9039",
      timestamp: "2026-09-10 14:32:05",
      eventType: "TAMPER_ATTEMPT_DETECTED",
      eventCode: "ALARM_HASH_MISMATCH",
      severity: "CRITICAL",
      actor: "Audit Node Flagged (Node ID: #7)",
      target: "DS-CAMO-0199",
      details: "CRITICAL: SHA-256 digest mismatch in segmentation mask archive. Original: 6b3f99... Current: f049bc... Asset quarantined.",
      txHash: "0x44fa709b78018e45d41289cf00192ba87635c104"
    },
    {
      id: "AUD-2026-9038",
      timestamp: "2026-09-10 14:15:00",
      eventType: "MODEL_WEIGHTS_VALIDATION",
      eventCode: "EVT_MDL_AUDIT",
      severity: "SUCCESS",
      actor: "AeroRecon AI Directorate (IP: 10.42.1.84)",
      target: "MDL-AERIAL-015",
      details: "ResNet50-AerialTarget-Recon layer weights SHA-256 verified 100% bit-match with Defense Ledger.",
      txHash: "0x3ab89c241de9901ac8e53189fc7c129e4b6028a3"
    },
    {
      id: "AUD-2026-9037",
      timestamp: "2026-09-10 13:50:22",
      eventType: "CLEARANCE_AUTH_SUCCESS",
      eventCode: "SEC_AUTH_OK",
      severity: "INFO",
      actor: "Col. V. Sharma (Lead Security Officer)",
      target: "Command Terminal Alpha",
      details: "Security clearance Level 5 Top Secret authenticated via 2FA Token + Hardware Dongle.",
      txHash: "0x0000000000000000000000000000000000000000"
    },
    {
      id: "AUD-2026-9036",
      timestamp: "2026-09-10 12:40:11",
      eventType: "MODEL_QUARANTINE_ACTION",
      eventCode: "SEC_QUARANTINE",
      severity: "WARNING",
      actor: "Automated Integrity Daemon #02",
      target: "MDL-SAM-099",
      details: "Model checkpoint quarantined due to unverified contributor public key signature from Frontier Defence Research.",
      txHash: "0x55a10935cf91280a6b3f990145a8de726b1c4309"
    },
    {
      id: "AUD-2026-9035",
      timestamp: "2026-09-10 11:15:40",
      eventType: "LEDGER_BLOCK_FINALIZED",
      eventCode: "BC_CONSENSUS_REACHED",
      severity: "INFO",
      actor: "PBFT Consensus Engine",
      target: "Block #4913",
      details: "Block sealed with 14 transactions. Merkle root 0x3ab89c2... validated across 28 validator nodes.",
      txHash: "0x7701ab924e5021ed9033481aa128e4529f76a34d"
    },
    {
      id: "AUD-2026-9034",
      timestamp: "2026-09-10 09:30:18",
      eventType: "SAR_DATASET_VERIFIED",
      eventCode: "EVT_SAR_VERIFY",
      severity: "SUCCESS",
      actor: "Naval Cyber AI Command (IP: 10.42.3.12)",
      target: "DS-SAR-0891",
      details: "SAR synthetic radar data payload verified against Naval cryptographic registry.",
      txHash: "0x7c129e4b6028a349bc9171f845021ed9033481aa"
    }
  ],

  // Recent Activity Feed for Dashboard
  recentActivity: [
    {
      type: "DATASET",
      title: "Tactical FLIR Dataset Verified",
      time: "2 mins ago",
      actor: "DRDO Vision Lab",
      status: "VERIFIED",
      hash: "8f43be71...bbd89"
    },
    {
      type: "INFERENCE",
      title: "Inference Output Sealed & Notarized",
      time: "6 mins ago",
      actor: "Consensus Node 04",
      status: "VERIFIED",
      hash: "fa7129bc...7654"
    },
    {
      type: "ALARM",
      title: "Integrity Mismatch Detected on Camo Masks",
      time: "18 mins ago",
      actor: "Audit Daemon",
      status: "TAMPERED",
      hash: "6b3f9901...1280a"
    },
    {
      type: "MODEL",
      title: "ResNet-50 Checkpoint Sealed on Ledger",
      time: "35 mins ago",
      actor: "AeroRecon AI",
      status: "VERIFIED",
      hash: "b7904128...09f93"
    },
    {
      type: "LEDGER",
      title: "Block #4914 Mined & Signed",
      time: "48 mins ago",
      actor: "Consensus Alpha",
      status: "INFO",
      hash: "0x89fc32a1...65f422"
    }
  ]
};

window.MockData = MockData;
