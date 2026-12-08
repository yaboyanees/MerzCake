const doc_data = [
  {
    "file_name": "AegisNet_BMC2_Suite_Tasking_20260408.pdf",
    "title": "Statement of Work (SOW) — Airborne Battle Management Command & Control (BMC2) Software Suite",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "David Vance (GS-14)",
    "document_date": "2026-04-08",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team"
    ],
    "cdrl_numbers": [
      "CDRL B003",
      "CDRL B004"
    ],
    "doc_references": [
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "DI-IPSC-81433A"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Red Hat OpenShift",
      "Link-16",
      "PostgreSQL",
      "Donovan AI"
    ],
    "doc_topics": [
      "Battle Management C2",
      "DevSecOps",
      "Tactical Cloud",
      "Software Integration"
    ],
    "bluf": "This Statement of Work defines agile DevSecOps delivery, systems integration, and qualification testing for the Airborne Battle Management Command & Control Software Suite under contract FA8625-25-D-0019 for the Mission Systems IPT. It governs the submission of CDRL B003 and CDRL B004 in compliance with DoDI 8510.01 and NIST SP 800-53 Rev 5.",
    "key_points": [
      "Defines agile DevSecOps delivery for containerized BMC2 applications hosted on the SAOC tactical cloud",
      "Mandates integration and verification of Red Hat OpenShift, Link-16, PostgreSQL, and Donovan AI",
      "Governs delivery of CDRL B003 (Kubernetes ATO documentation) and CDRL B004 (Common Operating Picture requirements)",
      "Requires all engineering baselines and deliverables to be managed in Windchill PLM and synchronized with SGP Knowledge Base"
    ],
    "enrichment_id": "1f18019d5092d946a36feb9c0c61f67f07b02ec3492346f70b3449f80daa7ad0",
    "source_sha256": "04a7c0133b1cd0a3ce9c6ed9f00d4a38b018550a837fb215cd40ba89cec48650",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AegisNet_BMC2_Suite_Tasking_20260408--be9aafe185c88586.json"
  },
  {
    "file_name": "AegisNet_CICD_SBOM_Gate_092226.pdf",
    "title": "Performance Work Statement (PWS) — Automated DevSecOps Continuous ATO & SBOM Vulnerability Gate",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "Capt Liam O'Connor",
    "document_date": "2026-09-22",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL B005",
      "CDRL B008"
    ],
    "doc_references": [
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "NIST SP 800-207",
      "DI-IPSC-81442A"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "GitLab",
      "Iron Bank",
      "Cosign",
      "CycloneDX SBOM",
      "Anchore Grype",
      "Red Hat OpenShift"
    ],
    "doc_topics": [
      "DevSecOps",
      "Software Bill of Materials",
      "Continuous ATO",
      "Cybersecurity Architecture",
      "Container Security"
    ],
    "bluf": "This Performance Work Statement defines requirements for automated DevSecOps CI/CD container hardening, CycloneDX SBOM attestation, and continuous ATO telemetry for the Cyber & Crypto Team under the Aegis-Net contract. It governs the delivery of CDRL B005 and CDRL B008 in accordance with DoDI 8510.01 and NIST SP 800-53 Rev 5.",
    "key_points": [
      "Establishes automated CI/CD container hardening, CycloneDX SBOM attestation, and continuous ATO telemetry",
      "Automates Iron Bank, Cosign, and Anchore Grype security scans across Red Hat OpenShift pipelines",
      "Governs deliverable submissions for CDRL B008 and CDRL B005 under DoDI 8510.01 and NIST SP 800-53 Rev 5",
      "Mandates baseline engineering synchronization across Windchill PLM and the SAOC enterprise SGP Knowledge Base"
    ],
    "enrichment_id": "e21df3d42455603ef4e35dc94ad9ba1eef1a7aff5c426d23688683e0e3f2e16c",
    "source_sha256": "7cd24912930db464d2bdd5e6607a42b66f50762bb56e01d6519b6634f723f412",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AegisNet_CICD_SBOM_Gate_092226--76a5c67a19915bff.json"
  },
  {
    "file_name": "AegisNet_Sept2026_Exec_Summary_v2.pdf",
    "title": "Aegis-Net Contract (FA8625-25-D-0019) Monthly Status Report — Tactical Cloud, DevSecOps & AI",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "David Vance (GS-14)",
    "document_date": "2026-10-07",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL B004",
      "CDRL B008",
      "CDRL B010"
    ],
    "doc_references": [
      "DI-IPSC-81433A",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "Anchore Grype",
      "CycloneDX SBOM",
      "Donovan AI",
      "GitLab",
      "Iron Bank",
      "Red Hat OpenShift",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Tactical Cloud",
      "DevSecOps",
      "Artificial Intelligence",
      "Earned Value Management"
    ],
    "bluf": "This monthly program status report outlines the September 2026 execution, Earned Value Management metrics, and technical activities for the Aegis-Net contract under the Mission Systems IPT. The report tracks CDRL B004, CDRL B008, and CDRL B010 compliance while detailing container security gates and offline AI briefing trials against DoDI 8510.01 and NIST SP 800-53 Rev 5.",
    "key_points": [
      "Maintained cumulative cost and schedule performance with a CPI of 1.03 and SPI of 1.01 for the September 2026 reporting period",
      "Enforced zero-critical-CVE container admission gate using Iron Bank, Anchore Grype, and CycloneDX SBOM under CDRL B008",
      "Conducted offline Donovan AI briefing trials deployed on Red Hat OpenShift under CDRL B010",
      "Tracked deliverables CDRL B004, CDRL B008, and CDRL B010 compliant with DoDI 8510.01, NIST SP 800-53 Rev 5, and DI-IPSC-81433A"
    ],
    "enrichment_id": "2a7643b8ad7fc96bd712433fee169e880528f0fd29bef2a60b4d1e780c14c641",
    "source_sha256": "aaa12c82f495b96e7a24e3a7bf4b77463ef92d1da8ad009320110c5c756e33ba",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AegisNet_Sept2026_Exec_Summary_v2--0460e5bf0e9846be.json"
  },
  {
    "file_name": "AegisNet_ZT_ICAM_Vault_Task_0721.pdf",
    "title": "Performance Work Statement (PWS) — Zero-Trust Tactical Cloud Identity & Key Management",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Capt Liam O'Connor",
    "document_date": "2026-07-21",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL B003",
      "CDRL B005"
    ],
    "doc_references": [
      "CNSSI 1253",
      "DoDI 8510.01",
      "NIST SP 800-207",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "HashiCorp Vault",
      "Istio Service Mesh",
      "Keycloak",
      "Red Hat OpenShift",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Zero Trust Architecture",
      "Identity Credential and Access Management",
      "Tactical Cloud",
      "Key Management",
      "Cybersecurity"
    ],
    "bluf": "This Performance Work Statement defines requirements for contractor engineering, integration, and verification of Zero-Trust Tactical Cloud Identity and Key Management under contract FA8625-25-D-0019 (Aegis-Net) for the Cyber & Crypto Team. It governs deliverables CDRL B003 and CDRL B005 in accordance with DoDI 8510.01, NIST SP 800-53 Rev 5, NIST SP 800-207, and CNSSI 1253.",
    "key_points": [
      "Establishes Zero-Trust ICAM and automated HSM key rotation across SAOC tactical cloud enclaves under Aegis-Net",
      "Deploys and integrates Keycloak, HashiCorp Vault, and Istio Service Mesh on Red Hat OpenShift",
      "Governs deliverable CDRL B005 under DoDI 8510.01 and CDRL B003 under NIST SP 800-53 Rev 5",
      "Mandates all engineering models and baseline changes be managed within Windchill PLM and synchronized with SGP Knowledge Base"
    ],
    "enrichment_id": "9d69f109b808cac284622e762afdd37afd26908ba4951ec6d295ae9f63a06981",
    "source_sha256": "043a5081911853ff746d63a52ab073683e2c60ff1e923df9cdac958b20688cbc",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AegisNet_ZT_ICAM_Vault_Task_0721--b4e4685e742e19ab.json"
  },
  {
    "file_name": "Aerial_Refueling_Slipway_Qual_v2.pdf",
    "title": "Statement of Work (SOW) — Aerial Refueling Boom & Receptacle Structural Qualification",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-07-15",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team"
    ],
    "cdrl_numbers": [
      "CDRL A003",
      "CDRL A010"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-HDBK-516C",
      "JSSG-2006"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Siemens NX",
      "Ansys Twin Builder",
      "STEP AP242"
    ],
    "doc_topics": [
      "Aerial Refueling",
      "Airframe Structures",
      "Structural Qualification",
      "Digital Twin",
      "Airworthiness Certification"
    ],
    "bluf": "This Statement of Work tasks the contractor with designing, certifying, and qualifying the universal aerial refueling slipway and forward fuselage reinforcement for the SAOC Air Vehicle IPT under contract FA8625-26-C-0042 (Scale). Deliverables include CDRL A010 and CDRL A003 digital twin models in compliance with MIL-STD-001, MIL-STD-1530D, MIL-HDBK-516C, and JSSG-2006.",
    "key_points": [
      "Governs universal aerial refueling slipway and forward fuselage reinforcement under contract FA8625-26-C-0042 (Scale)",
      "Mandates structural qualification compliance with MIL-STD-001, MIL-STD-1530D, MIL-HDBK-516C, and JSSG-2006",
      "Requires delivery of CDRL A010 and CDRL A003 managed through Windchill PLM and SGP Knowledge Base",
      "Integrates engineering environments including Siemens NX, Ansys Twin Builder, and STEP AP242"
    ],
    "enrichment_id": "dd277267c091cabf8b816f29f991a8c25a8122d0eae4f2c4a317c1848dacc0f2",
    "source_sha256": "7ba9de33be9e8cbf738adf1071f87eb65ae4b56004b2501f91199198fc638d8e",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Aerial_Refueling_Slipway_Qual_v2--3e6dec8039bce7f5.json"
  },
  {
    "file_name": "Airborne_AI_Briefings_AegisNet_1013.pdf",
    "title": "Performance Work Statement (PWS) — Airborne Tactical AI Decision-Support & Automated Briefings",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "David Vance (GS-14)",
    "document_date": "2026-10-13",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team"
    ],
    "cdrl_numbers": [
      "CDRL B004",
      "CDRL B010"
    ],
    "doc_references": [
      "DI-IPSC-81433A",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "Donovan AI",
      "PostgreSQL",
      "Red Hat OpenShift",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Artificial Intelligence",
      "Battle Management C2",
      "Tactical Cloud Architecture",
      "Automated Briefings"
    ],
    "bluf": "This Performance Work Statement defines requirements for integrating and deploying air-gapped Donovan AI inference pipelines on the SAOC tactical cloud for the Battle Management C2 Team under contract FA8625-25-D-0019 (Aegis-Net). It governs deliverable requirements for CDRL B004 and CDRL B010 in compliance with DoDI 8510.01, NIST SP 800-53 Rev 5, and DI-IPSC-81433A.",
    "key_points": [
      "Deploys air-gapped Donovan AI inference pipelines and SGP Knowledge Base on Red Hat OpenShift.",
      "Governs formal deliverable submissions for CDRL B010 and CDRL B004.",
      "Assigns baseline configuration change approval and technical acceptance to David Vance (GS-14).",
      "Mandates integration compliance with DoDI 8510.01, NIST SP 800-53 Rev 5, and DI-IPSC-81433A."
    ],
    "enrichment_id": "b3106255b4a7e12b024a835ce3b658c91341e5e2cc2ae758a5d397829512c164",
    "source_sha256": "a5c1eba9b24cb96befbc5ae3398e20d879f863b2d62818eb3dcaab6eeba48fa4",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Airborne_AI_Briefings_AegisNet_1013--feabadd1dc3c356b.json"
  },
  {
    "file_name": "APU_72hr_Alert_Cooling_Thorne_0929.pdf",
    "title": "Performance Work Statement (PWS) — Auxiliary Power Unit (APU) Ground-Alert Endurance & Liquid Cooling",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Dr. Aris Thorne",
    "document_date": "2026-09-29",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team"
    ],
    "cdrl_numbers": [
      "CDRL A006",
      "CDRL A007",
      "CDRL A015"
    ],
    "doc_references": [
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "MIL-STD-704F"
    ],
    "tech_stack": [
      "MATLAB/Simulink",
      "PAO Liquid Cooling",
      "SGP Knowledge Base",
      "Variable Frequency Starter Generators (VFSG)",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Auxiliary Power Unit",
      "Ground-Alert Endurance",
      "Liquid Cooling Systems",
      "Power Generation"
    ],
    "bluf": "This Performance Work Statement defines engineering, integration, and verification requirements for Auxiliary Power Unit (APU) ground-alert endurance and liquid cooling under contract FA8625-26-C-0042 (Scale) for the Propulsion & Power Team. It governs CDRL A006, CDRL A007, and CDRL A015 deliverables in compliance with MIL-STD-001, MIL-STD-704F, and MIL-HDBK-516C standards.",
    "key_points": [
      "Validates 72-hour continuous ground-alert APU endurance and PAO liquid cooling redundancy.",
      "Governs deliverables CDRL A006, CDRL A007, and CDRL A015 aligned to MIL-STD-001, MIL-STD-704F, and MIL-HDBK-516C.",
      "Mandates integration and verification of Variable Frequency Starter Generators (VFSG) and MATLAB/Simulink models managed in Windchill PLM.",
      "Requires CCB adjudication via formal ECP submitted to Dr. Aris Thorne for any inter-IPT baseline modifications."
    ],
    "enrichment_id": "8c08e1a823bdbb678ad152d04c45ae4e19730502ea1e53fe78e7186fdfa52116",
    "source_sha256": "ae05368fbe4e0479609e90b56b1f60223ab5e034bda64e0e21453fbc551aed9d",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "APU_72hr_Alert_Cooling_Thorne_0929--0d1780e561aa69fd.json"
  },
  {
    "file_name": "AV_CDR_Readiness_Sync_Notes_060426.pdf",
    "title": "Air Vehicle IPT — Critical Design Review (CDR) Readiness & Radome Integration Sync",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-06-04",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL A002",
      "CDRL A003",
      "CDRL A004",
      "CDRL A005",
      "CDRL A006",
      "CDRL C001"
    ],
    "doc_references": [
      "ICD-SAOC-01",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-704F",
      "SAE AS6531"
    ],
    "tech_stack": [
      "Ansys Twin Builder",
      "ARINC 664 Part 7",
      "Cameo Systems Modeler",
      "FAB-T",
      "MATLAB/Simulink",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Airframe Structures",
      "Critical Design Review",
      "Digital Twin",
      "Power & Avionics Integration"
    ],
    "bluf": "This memorandum documents the Air Vehicle IPT Critical Design Review (CDR) readiness and radome integration synchronization chaired by Col Marcus Duncan under Contract FA8625-26-C-0042 (Scale). Key outcomes include approving Fuselage Station 420 reinforcement, confirming a 1.8 ms ARINC 664 latency, and assigning cross-team action items for CDRLs A001 through A006 and C001 in accordance with ICD-SAOC-01 and MIL-STD-1530D.",
    "key_points": [
      "Approved Fuselage Station 420 radome reinforcement",
      "Confirmed 1.8 ms ARINC 664 bus latency",
      "Allocated 35 kW electrical power for FAB-T integration",
      "Assigned CDRL A001–A006 and CDRL C001 actions across Air Vehicle IPT sub-teams"
    ],
    "enrichment_id": "a78d5afce49d7d7830f8a0ff247a9e76c8c1b65866bb3240545241d1dc956567",
    "source_sha256": "e9cf23aa459a23b7055d189c989880185fb49791b427fc1f8fd823f7c419c071",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AV_CDR_Readiness_Sync_Notes_060426--b998d4c684067607.json"
  },
  {
    "file_name": "AV_EW_Refuel_FBW_Sync_092426_notes.pdf",
    "title": "Air Vehicle IPT — Electronic Warfare RF Blanking, Aerial Refueling & Fly-By-Wire Integration Sync",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-09-24",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team"
    ],
    "cdrl_numbers": [
      "CDRL A008",
      "CDRL A010",
      "CDRL A013",
      "CDRL A015"
    ],
    "doc_references": [
      "ICD-SAOC-03",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "SAE AS6531",
      "MIL-STD-704F"
    ],
    "tech_stack": [
      "AN/ALQ-257 Viper Shield",
      "ARINC 664 Part 7",
      "VxWorks 653 RTOS",
      "Siemens NX",
      "MATLAB/Simulink",
      "Windchill PLM",
      "SGP Knowledge Base"
    ],
    "doc_topics": [
      "Electronic Warfare",
      "Aerial Refueling",
      "Fly-By-Wire Integration",
      "Avionics & Flight Controls"
    ],
    "bluf": "This memorandum documents the Air Vehicle IPT synchronization meeting decisions regarding RF blanking timing, aerial refueling slipway loads, and fly-by-wire milestones for Contract FA8625-26-C-0042 (Scale). Key outcomes include locking the 42 ns RF blanking timing under ICD-SAOC-03 and assigning deliverable actions across CDRL A008, CDRL A010, CDRL A013, and CDRL A015.",
    "key_points": [
      "Locked 42 ns RF blanking pulse timing under ICD-SAOC-03",
      "Assigned action items and tracking for CDRL A008, CDRL A010, CDRL A013, and CDRL A015",
      "Reviewed subsystem artifacts across AN/ALQ-257 Viper Shield, ARINC 664 Part 7, and VxWorks 653 RTOS",
      "Evaluated interface compliance against MIL-STD-001, MIL-STD-1530D, SAE AS6531, and MIL-STD-704F"
    ],
    "enrichment_id": "e885d5d922247ea3e6b4ffb42aa4b04bbf86cd395e3384038cbf0b13e4661181",
    "source_sha256": "65817bcefa11d44197b3b27cccf7c96bb9415c516459e9aa52f144fd9d797302",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "AV_EW_Refuel_FBW_Sync_092426_notes--35c1e75076120a97.json"
  },
  {
    "file_name": "BMC2_Traceability_Spec_81433A_CLEAN.pdf",
    "title": "Software Requirements Specification (SRS) & Interface Traceability Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)",
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "David Vance (GS-14)",
    "document_date": "2026-03-25",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team"
    ],
    "cdrl_numbers": [
      "CDRL B004"
    ],
    "doc_references": [
      "MIL-STD-001",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "ICD-SAOC-02",
      "MIL-STD-6016"
    ],
    "tech_stack": [
      "Cameo Systems Modeler",
      "Windchill PLM",
      "SGP Knowledge Base",
      "PostgreSQL",
      "Radiant Mercury",
      "Red Hat OpenShift"
    ],
    "doc_topics": [
      "Software Requirements Specification",
      "Requirements Traceability",
      "Battle Management C2",
      "Model-Based Systems Engineering"
    ],
    "bluf": "This Data Item Description tailors DI-IPSC-81433A to establish software requirements and interface traceability data package requirements for the Battle Management C2 Team across the Aegis-Net and Scale contracts. It governs CDRL B004 deliverables in compliance with MIL-STD-001, DoDI 8510.01, NIST SP 800-53 Rev 5, MIL-STD-6016, and ICD-SAOC-02 to enforce bi-directional traceability in Cameo Systems Modeler.",
    "key_points": [
      "Governs CDRL B004 delivery under contracts FA8625-25-D-0019 and FA8625-26-C-0042",
      "Enforces bi-directional requirements traceability within Cameo Systems Modeler for containerized BMC2 applications",
      "Mandates technical baseline compliance with MIL-STD-001, DoDI 8510.01, NIST SP 800-53 Rev 5, ICD-SAOC-02, and MIL-STD-6016",
      "Requires delivery integration with Red Hat OpenShift, Radiant Mercury, PostgreSQL, and Windchill PLM"
    ],
    "enrichment_id": "ca00f22eebca786e854b0fca291d0dcbcdbe5903a335ad97ae7237b8fc40121e",
    "source_sha256": "c0920635991944eac2594526b1afa2df16288129dc4d95f2b7a1f51636d19d20",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "BMC2_Traceability_Spec_81433A_CLEAN--b0ff180ac0651030.json"
  },
  {
    "file_name": "CDM_DataRights_Benchmark_102826.pdf",
    "title": "Contracts & Data Management IPT — Data Rights Escrow Audit & Hybrid RAG Benchmark Sign-Off",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Keziah Sterling (GS-13)",
    "document_date": "2026-10-28",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > Financial & Earned Value Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D003",
      "CDRL D004"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "EIA-649C",
      "EIA-748D",
      "ICD-SAOC-04"
    ],
    "tech_stack": [
      "Donovan AI",
      "PostgreSQL",
      "Reducto",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Benchmarking",
      "Configuration Management",
      "Data Rights",
      "Earned Value Management"
    ],
    "bluf": "This memorandum documents the Contracts & Data Management IPT sign-off on the 60-document SAOC Data Library benchmark and closing of Government Purpose Rights assertions under contracts FA8625-26-C-0042 (Scale) and FA8625-25-D-0019 (Aegis-Net). Key outcomes include ratifying the hybrid SQL and vector benchmark, closing 100% of GPR assertions, and tracking CDRL D001, CDRL D003, and CDRL D004 against EIA-649C, EIA-748D, and DI-MGMT-81466A.",
    "key_points": [
      "Chaired by Keziah Sterling (GS-13) for the Contracts & Data Management IPT",
      "Signed off on the 60-document hybrid SQL + vector benchmark",
      "Closed 100% of Government Purpose Rights (GPR) data-rights assertions",
      "Governs and tracks deliverable actions for CDRL D001, CDRL D003, and CDRL D004"
    ],
    "enrichment_id": "b6d5f19ff1a91fb235444fd44a978973e6f174ea5dbd3abd7ff39f232cf5a12f",
    "source_sha256": "c8137ac35961618f5f924434ec69f9098ab52c633e56f51ce1d82b8bd8ef6448",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "CDM_DataRights_Benchmark_102826--099ed6b87a0c0eda.json"
  },
  {
    "file_name": "CDM_Q3_Review_Notes_090226_MD.pdf",
    "title": "Contracts & Data Management IPT — Quarterly EVM Surveillance & Data Library Readiness Review",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-09-02",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > Financial & Earned Value Team"
    ],
    "cdrl_numbers": [
      "CDRL A011",
      "CDRL B001",
      "CDRL D001",
      "CDRL D003"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "EIA-649C",
      "EIA-748D"
    ],
    "tech_stack": [
      "Donovan AI",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Data Management",
      "Configuration Management",
      "Contract Governance"
    ],
    "bluf": "This memorandum documents the quarterly governance decisions and readiness review conducted by the Contracts & Data Management IPT across contracts FA8625-26-C-0042 (Scale) and FA8625-25-D-0019 (Aegis-Net). Key outcomes include locking the mandatory 15-field SGP metadata schema, approving a $570K reserve reallocation for EMP testing, and assigning tracking for CDRL A011, CDRL B001, CDRL D001, and CDRL D003 under DI-MGMT-81466A, EIA-649C, and EIA-748D.",
    "key_points": [
      "Locked mandatory 15-field metadata schema for SGP Data Library ingestion",
      "Approved $570K management reserve reallocation for EMP chamber testing",
      "Evaluated interface and EVM compliance against DI-MGMT-81466A, EIA-649C, and EIA-748D",
      "Assigned deliverable tracking and action items for CDRL A011, CDRL B001, CDRL D001, and CDRL D003"
    ],
    "enrichment_id": "cb791e6a46dda2d66dc6675ff643061075978b0081cc4c3890754f63ac59a1ed",
    "source_sha256": "18e9949fb0e2057b5508ffcad9c0bce78992ba9d0a9fc1a3ee87a4f3ecd05601",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "CDM_Q3_Review_Notes_090226_MD--d11bb5cc23e224b4.json"
  },
  {
    "file_name": "Combined_Aug2026_Prog_Update_0904.pdf",
    "title": "Scale & Aegis-Net Monthly Status Report — Zero-Trust Cloud, Multi-INT COP & CBM+",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-09-04",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT"
    ],
    "cdrl_numbers": [
      "CDRL B005",
      "CDRL B006",
      "CDRL D003",
      "CDRL C003"
    ],
    "doc_references": [
      "NIST SP 800-207",
      "DoDI 8510.01",
      "MIL-STD-6016",
      "MIL-STD-001",
      "MIL-STD-3034A",
      "EIA-748D"
    ],
    "tech_stack": [
      "Red Hat OpenShift",
      "Keycloak",
      "HashiCorp Vault",
      "Istio Service Mesh",
      "Apache Kafka",
      "PostGIS",
      "PostgreSQL",
      "Windchill PLM",
      "SGP Knowledge Base"
    ],
    "doc_topics": [
      "Zero Trust Architecture",
      "Multi-INT Fusion",
      "Cloud Security",
      "Earned Value Management"
    ],
    "bluf": "This monthly status report summarizes technical execution, Earned Value Management status, and CDRL deliverable progress across the Scale (FA8625-26-C-0042) and Aegis-Net (FA8625-25-D-0019) contracts for the reporting period ending September 4, 2026. Key milestones achieved include Continuous ATO approval for the tactical cloud, sub-250 ms Multi-INT COP track fusion, and completion of the IBR audit under EIA-748D across CDRL B005, CDRL B006, CDRL C003, and CDRL D003.",
    "key_points": [
      "Achieved Continuous ATO (cATO) for Red Hat OpenShift tactical cloud under CDRL B005",
      "Demonstrated Multi-INT COP track fusion latency under 250 ms under CDRL B006",
      "Completed Integrated Baseline Review (IBR) audit in compliance with EIA-748D under CDRL D003",
      "Maintained zero unmitigated critical-path schedule blockers with artifacts published to Windchill PLM and SGP Knowledge Base"
    ],
    "enrichment_id": "a58536aa4ac5047f3b0113ead250c71953aca3e73d8d88c544f881e22c43a87e",
    "source_sha256": "e441bb47dadfd823eb1b44c7d9e7614fa650c259f18dc06bc06519adf989877b",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Combined_Aug2026_Prog_Update_0904--79e42f139f99566d.json"
  },
  {
    "file_name": "DataRights_SBOM_Escrow_Sterling_v3.pdf",
    "title": "Performance Work Statement (PWS) — Enterprise Data Rights, SBOM Escrow & CUI Marking Governance",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Keziah Sterling (GS-13)",
    "document_date": "2026-10-06",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D004"
    ],
    "doc_references": [
      "DoDI 8510.01",
      "EIA-649C",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "GitLab",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Configuration Management",
      "CUI Marking Governance",
      "Data Rights",
      "Software Bill Of Materials"
    ],
    "bluf": "This Performance Work Statement defines enterprise data rights assertion tracking, source-code escrow verification, and automated CUI portion-marking governance for the Scale and Aegis-Net efforts. It governs CDRL D001 and CDRL D004 deliverables under MIL-STD-001 and EIA-649C standards synchronized via Windchill PLM and the SGP Knowledge Base.",
    "key_points": [
      "Tracks Government Purpose Rights (GPR) assertions, source-code escrow, and CUI portion-marking validation across Scale and Aegis-Net.",
      "Governs the delivery of CDRL D004 under MIL-STD-001 and CDRL D001 under EIA-649C.",
      "Mandates integration and baseline synchronization across Windchill PLM, SGP Knowledge Base, and GitLab.",
      "Requires Engineering Change Proposals (ECPs) affecting baseline configurations to be submitted to Keziah Sterling (GS-13) for CCB adjudication."
    ],
    "enrichment_id": "ff2df21bfc0296a2a66b98192caf99ab318ab65f1db54d5986ce6a608a8c9f2e",
    "source_sha256": "7bd6dac17ba8d3d54f55ad2beeb8fcf7c3a7415b79edf915a33494dd841b1d6f",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "DataRights_SBOM_Escrow_Sterling_v3--8f8d10354a99d2dc.json"
  },
  {
    "file_name": "Depot_CBM_Prognostics_Chen_v1.pdf",
    "title": "Statement of Work (SOW) — Depot-Level Condition-Based Maintenance Plus (CBM+) Analytics",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Robert Chen",
    "document_date": "2026-07-29",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team"
    ],
    "cdrl_numbers": [
      "CDRL C003",
      "CDRL C004"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-3034A",
      "DI-SESS-80979B"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "PostgreSQL",
      "Donovan AI"
    ],
    "doc_topics": [
      "Condition-Based Maintenance Plus",
      "Depot Maintenance",
      "Predictive Analytics",
      "Prognostics Data Pipelines"
    ],
    "bluf": "This Statement of Work establishes predictive maintenance data pipelines, analytics, and prognostics dashboards for the Depot Maintenance Team under the Scale contract (FA8625-26-C-0042). It governs CDRL C003 and CDRL C004 deliverables in accordance with MIL-STD-001, MIL-STD-3034A, and DI-SESS-80979B using Windchill PLM, PostgreSQL, Donovan AI, and the SGP Knowledge Base.",
    "key_points": [
      "Governs the preparation and submission of CDRL C003 and CDRL C004 under MIL-STD-001 and MIL-STD-3034A",
      "Mandates baseline synchronization and engineering model integration across Windchill PLM, PostgreSQL, Donovan AI, and the SGP Knowledge Base",
      "Designates Robert Chen as Depot Sustainment Lead for Configuration Control Board ECP adjudication and final deliverable acceptance",
      "Requires contractor engineering support for Depot-Level CBM+ analytics across airframe, mission systems, cyber, and depot sustainment interfaces"
    ],
    "enrichment_id": "e6eeef5a6b340800a5522c9178c72a0c3e19a09bd91f7127e8271bcdd3d2feed",
    "source_sha256": "ee4f11aabb100c1154b68013b2502e76f8fd8cff39e458b6836a58768e5b24d1",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Depot_CBM_Prognostics_Chen_v1--2ff3902c5c4bb3eb.json"
  },
  {
    "file_name": "DI-MGMT-81466A_Tailoring_v3_CLEAN.pdf",
    "title": "Contract Performance Report (CPR) & Integrated Master Schedule (IMS) Deliverable Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-01-20",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > Financial & Earned Value Team"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL A002",
      "CDRL B001",
      "CDRL D001"
    ],
    "doc_references": [
      "EIA-748D",
      "MIL-STD-001",
      "MIL-STD-881F"
    ],
    "tech_stack": [
      "Microsoft Project",
      "Oracle Primavera P6",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Integrated Master Schedule",
      "Contract Deliverables",
      "Configuration Management"
    ],
    "bluf": "This Data Item Description tailors DI-MGMT-81466A to establish mandatory Earned Value Management reporting and Integrated Master Schedule submission requirements under Contract FA8625-26-C-0042 (Scale). It governs the preparation and delivery of CDRL A001, CDRL A002, CDRL B001, and CDRL D001 in compliance with EIA-748D, MIL-STD-001, and MIL-STD-881F.",
    "key_points": [
      "Establishes content and machine-readable schema requirements for Contract FA8625-26-C-0042 (Scale)",
      "Governs deliverable specifications for CDRL A001, CDRL A002, CDRL B001, and CDRL D001",
      "Enforces baseline compliance with MIL-STD-001, MIL-STD-881F, and EIA-748D",
      "Mandates toolset exports and ingestion via Oracle Primavera P6, Microsoft Project, Windchill PLM, and SGP Knowledge Base"
    ],
    "enrichment_id": "8ed204c5d78776ae41682f0fc1e45659266b2a3a97641f9edfdf42f87394dd21",
    "source_sha256": "47f2f6efdb01c26e59f1cd2086fc97447e5b10add5569f88aade50d1919c5372",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "DI-MGMT-81466A_Tailoring_v3_CLEAN--a7336bb228f18b46.json"
  },
  {
    "file_name": "DMSMS_Spares_Provisioning_Chen_v2.pdf",
    "title": "Statement of Work (SOW) — Supply Chain Diminishing Manufacturing Sources (DMSMS) & Spares Provisioning",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Robert Chen",
    "document_date": "2026-10-16",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT"
    ],
    "cdrl_numbers": [
      "CDRL C004",
      "CDRL C006"
    ],
    "doc_references": [
      "DI-SESS-80979B",
      "EIA-649C",
      "MIL-STD-001",
      "MIL-STD-3034A"
    ],
    "tech_stack": [
      "PostgreSQL",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "DMSMS",
      "Spares Provisioning",
      "Depot Maintenance",
      "Supply Chain Management"
    ],
    "bluf": "This Statement of Work establishes requirements for proactive Diminishing Manufacturing Sources and Material Shortages (DMSMS) monitoring and initial depot spares provisioning under contract FA8625-26-C-0042 (Scale). It governs the delivery of CDRL C004 and CDRL C006 in compliance with MIL-STD-001 and MIL-STD-3034A while maintaining integration across Windchill PLM and the SGP Knowledge Base.",
    "key_points": [
      "Governs CDRL C004 and CDRL C006 deliverable requirements under FA8625-26-C-0042 (Scale)",
      "Tracks LRU obsolescence and provisioning data within Windchill PLM, SGP Knowledge Base, and PostgreSQL",
      "Mandates technical compliance with MIL-STD-001, MIL-STD-3034A, DI-SESS-80979B, and EIA-649C",
      "Requires formal ECP submission to Depot Sustainment Lead Robert Chen for CCB adjudication"
    ],
    "enrichment_id": "4ce2dd1ef9d04e618398fc1292de519c7af36e333d0099621ae2a60449475adb",
    "source_sha256": "e471a826d88a10854404e1338ba8d7967750a2f00d0cd4c76a2c25ab35cc617c",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "DMSMS_Spares_Provisioning_Chen_v2--97f72193cbf9739d.json"
  },
  {
    "file_name": "Dorsal_Radome_BirdStrike_Lightning_v1.pdf",
    "title": "Statement of Work (SOW) — Dorsal Radome Composite Bird-Strike & Lightning Strike Qualification",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-09-25",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team"
    ],
    "cdrl_numbers": [
      "CDRL A002",
      "CDRL A014"
    ],
    "doc_references": [
      "ICD-SAOC-01",
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-464D"
    ],
    "tech_stack": [
      "Ansys Twin Builder",
      "Digital Twin",
      "SGP Knowledge Base",
      "Siemens NX",
      "STEP AP242",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Airframe Structures",
      "Bird-Strike Qualification",
      "Lightning Protection",
      "Radome Testing",
      "Airworthiness Certification"
    ],
    "bluf": "This Statement of Work defines the engineering, verification, and testing requirements for dorsal SATCOM radome composite bird-strike impact and Zone-1A lightning qualification under contract FA8625-26-C-0042 (Scale). It governs the delivery of CDRL A014 and CDRL A002 in accordance with MIL-STD-001, MIL-STD-1530D, MIL-STD-464D, and MIL-HDBK-516C baselines.",
    "key_points": [
      "Defines qualification testing requirements for high-velocity bird-strike impact and Zone-1A direct lightning attachment on the dorsal SATCOM radome",
      "Governs the submittal and delivery of CDRL A014 under MIL-STD-001 and CDRL A002 under MIL-STD-1530D",
      "Mandates integration of engineering models and digital twins using Siemens NX, Ansys Twin Builder, and STEP AP242 within Windchill PLM",
      "Requires formal ECP submission to Col Marcus Duncan for CCB adjudication on changes impacting form, fit, function, power, or thermal baselines"
    ],
    "enrichment_id": "f799e8d7d63b650bec24386b047a4c558a05017d9f3ddc0549a0195af9e2ca15",
    "source_sha256": "3992c112316a38d6bf5de64173c45b686dc3d74b2dd6b6c51770456c7cba43c2",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Dorsal_Radome_BirdStrike_Lightning_v1--12161e7d53359d14.json"
  },
  {
    "file_name": "EMP_HIRF_Acoustic_Test_Thorne_0819.pdf",
    "title": "Performance Work Statement (PWS) — Survivability, Acoustic & Electromagnetic Hardening Verification",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Dr. Aris Thorne",
    "document_date": "2026-08-19",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team"
    ],
    "cdrl_numbers": [
      "CDRL A011",
      "CDRL A012"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-464D",
      "MIL-STD-461G",
      "MIL-STD-1474E"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Ansys HFSS",
      "MATLAB/Simulink"
    ],
    "doc_topics": [
      "Electromagnetic Environmental Effects",
      "High-Intensity Radiated Fields",
      "Acoustic Hardening",
      "Airworthiness Qualification"
    ],
    "bluf": "This Performance Work Statement defines full-aircraft EMP, HIRF, and cabin acoustic attenuation verification requirements for the Air Vehicle IPT under the Scale contract. It mandates delivery of CDRL A011 and CDRL A012 in compliance with MIL-STD-001, MIL-STD-464D, MIL-STD-461G, and MIL-STD-1474E.",
    "key_points": [
      "Establishes full-aircraft EMP, HIRF, and cabin acoustic attenuation testing across the Air Vehicle IPT",
      "Governs deliverable submissions for CDRL A011 and CDRL A012 under FA8625-26-C-0042",
      "Mandates engineering simulation integration in Ansys HFSS and MATLAB/Simulink",
      "Requires ECP submission to Dr. Aris Thorne for cross-IPT interface modifications prior to CCB review"
    ],
    "enrichment_id": "e16f1384f74812bc5a24c9d7c600347d58b2bf89c906ed37d28f1cbc99340562",
    "source_sha256": "63367f911754233f83dcbc9087924e6bf224da3246a87fcddf04723cd989d2b5",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "EMP_HIRF_Acoustic_Test_Thorne_0819--aec7eb981536237c.json"
  },
  {
    "file_name": "EVM_IBR_Surveillance_Sterling_FINAL.pdf",
    "title": "Statement of Work (SOW) — Earned Value Management (EVM) Surveillance & Integrated Baseline Review",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Keziah Sterling (GS-13)",
    "document_date": "2026-08-12",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > Financial & Earned Value Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D003"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "EIA-748D",
      "MIL-STD-001",
      "MIL-STD-881F"
    ],
    "tech_stack": [
      "Cobra EVM",
      "Oracle Primavera P6",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Integrated Baseline Review",
      "Program Control",
      "Contract Deliverables"
    ],
    "bluf": "This Statement of Work establishes contractor requirements for independent Earned Value Management surveillance and Integrated Baseline Review preparation supporting the Financial & Earned Value Team under contract FA8625-26-C-0042 (Scale). The tasking mandates baseline reconciliation across Oracle Primavera P6 and Cobra EVM to govern CDRL D001 and CDRL D003 deliverables in compliance with EIA-748D and MIL-STD-001.",
    "key_points": [
      "Governs CDRL D001 and CDRL D003 deliverable submissions via Windchill PLM and SGP Knowledge Base",
      "Reconciles Oracle Primavera P6 and Cobra EVM baselines in compliance with EIA-748D and MIL-STD-001",
      "Requires ECP submissions across IPT boundaries to be submitted to Keziah Sterling (GS-13) for CCB adjudication",
      "Enforces contractor compliance with work breakdown structures and reporting per MIL-STD-881F and DI-MGMT-81466A"
    ],
    "enrichment_id": "5553ced21d2a5f2bfafd889bc385dcabfe0e669293789164a50a64a85f42449d",
    "source_sha256": "47abb425a5e54a82d4ff80992958a7067fadff75418be4b601ab40188e40b42a",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "EVM_IBR_Surveillance_Sterling_FINAL--eace1595be061b9d.json"
  },
  {
    "file_name": "EW_SelfProtect_ViperShield_070826.pdf",
    "title": "Performance Work Statement (PWS) — Airborne Electronic Warfare (EW) & Self-Protection Suite",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-07-08",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT"
    ],
    "cdrl_numbers": [
      "CDRL A008",
      "CDRL A009"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-461G",
      "MIL-STD-464D",
      "ICD-SAOC-03"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "AN/ALQ-257 Viper Shield",
      "ARINC 664 Part 7"
    ],
    "doc_topics": [
      "Electronic Warfare",
      "Self-Protection Systems",
      "Avionics Integration",
      "Systems Engineering"
    ],
    "bluf": "This Performance Work Statement defines engineering, baseline integration, and qualification testing requirements for the SAOC Airborne Electronic Warfare and Self-Protection Suite under Contract FA8625-26-C-0042 (Scale). It governs CDRLs A008 and A009 deliverables in accordance with MIL-STD-001, MIL-STD-461G, MIL-STD-464D, and ICD-SAOC-03.",
    "key_points": [
      "Governs data deliverables CDRL A008 (MIL-STD-001) and CDRL A009 (MIL-STD-461G) under DD Form 1423 schedules",
      "Mandates integration and verification of AN/ALQ-257 Viper Shield, Missile Warning System (MWS), and ARINC 664 Part 7",
      "Requires engineering models and baselines to be managed in Windchill PLM and synchronized with SGP Knowledge Base",
      "Enforces formal Engineering Change Proposal (ECP) submission to Maj Elena Rostova for CCB adjudication"
    ],
    "enrichment_id": "f3e9d297ccc8af783fea0551ec79d8e729f11c178b87b9354b9c7111fe3328ff",
    "source_sha256": "a68fb5323a31774cf50a12fb59aa01bbb6cf2a75763a525df473faeac13f0b51",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "EW_SelfProtect_ViperShield_070826--89019e95a61680d0.json"
  },
  {
    "file_name": "FA8625-26-C-0042_July2026_Status_v3.pdf",
    "title": "Scale Contract (FA8625-26-C-0042) Monthly Status Report — Avionics, EW & Aerial Refueling",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-08-06",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT"
    ],
    "cdrl_numbers": [
      "CDRL A008",
      "CDRL A010",
      "CDRL B002"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "ICD-SAOC-03",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-188-165A"
    ],
    "tech_stack": [
      "AN/ALQ-257 Viper Shield",
      "Ansys Twin Builder",
      "ARINC 664 Part 7",
      "FAB-T",
      "KG-175D Encryptor",
      "SGP Knowledge Base",
      "Siemens NX",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Electronic Warfare",
      "Aerial Refueling",
      "Avionics Integration"
    ],
    "bluf": "This Monthly Program Status Report summarizes July 2026 technical execution, Earned Value Management performance, and risk status for the Scale contract (FA8625-26-C-0042) across the Air Vehicle IPT and Mission Systems IPT. The reporting period achieved a CPI of 1.02 and SPI of 0.99 while advancing aerial refueling proof-load testing and AN/ALQ-257 integration across CDRL A008, CDRL A010, and CDRL B002.",
    "key_points": [
      "Achieved July 2026 contract cost and schedule performance indices of CPI 1.02 and SPI 0.99",
      "Completed proof-load testing of the aerial refueling slipway governed by CDRL A010 and MIL-STD-1530D",
      "Stood up AN/ALQ-257 Viper Shield EW bench to support hardware-in-the-loop testing under CDRL A008",
      "Progressed deliverable baselines for CDRL A008, CDRL A010, and CDRL B002 into Windchill PLM and SGP Knowledge Base"
    ],
    "enrichment_id": "154a5e3e41d0d2005259d8d57d292419c36792153d36a36a035f7e3592d86a04",
    "source_sha256": "9ca4748420f5bd37351f02a6944e56f0127890469b48f47cc88f172fa336186c",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FA8625-26-C-0042_July2026_Status_v3--a72ab45ee7ccfd20.json"
  },
  {
    "file_name": "FA8625-26-C-0042_May2026_Report_v2.pdf",
    "title": "Scale Contract (FA8625-26-C-0042) Monthly Status Report — Engineering & Integration Focus",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-06-05",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL A002",
      "CDRL A003",
      "CDRL A005",
      "CDRL A006",
      "CDRL B002",
      "CDRL D001"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "MIL-STD-704F",
      "MIL-STD-001",
      "MIL-STD-188-165A",
      "DoDI 8510.01"
    ],
    "tech_stack": [
      "ARINC 664 Part 7",
      "VxWorks 653 RTOS",
      "Ansys Twin Builder",
      "Cameo Systems Modeler",
      "Red Hat OpenShift",
      "Donovan AI",
      "Windchill PLM",
      "SGP Knowledge Base"
    ],
    "doc_topics": [
      "Monthly Program Status",
      "Earned Value Management",
      "Digital Twin",
      "Avionics & Software Integration"
    ],
    "bluf": "This monthly program status report documents May 2026 engineering maturation, EVM performance, and CDRL deliverable progress for the Scale contract (FA8625-26-C-0042) across the Air Vehicle and Mission Systems IPTs. Key outcomes include cumulative performance metrics of CPI 1.01 and SPI 0.96, achievement of 94% Digital Twin structural correlation, and compliance with governing standards including DI-MGMT-81466A and DoDI 8510.01.",
    "key_points": [
      "Earned value metrics recorded a CPI of 1.01 and an SPI of 0.96 for the May 2026 reporting period",
      "Mitigated a 9-day ARINC 664 switch delay via VxWorks 653 bench emulation",
      "Achieved 94% Digital Twin structural correlation across engineering simulation baselines",
      "Maintained on-schedule delivery across all tracked CDRLs including CDRL A001, A002, A003, A005, A006, B002, and D001"
    ],
    "enrichment_id": "1b9e412ad9d08350c9f0435d0e2f00b9f90dd27f9951ea781ca7c355ce388670",
    "source_sha256": "b532c88ad03900d1da7fe49975140567674e6e9d66f6ad1cc03e87ea3c6dce66",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FA8625-26-C-0042_May2026_Report_v2--e4fc2c0b31aa317f.json"
  },
  {
    "file_name": "FA8625-26-C-0042_Sept2026_ProgRpt.pdf",
    "title": "Scale Contract (FA8625-26-C-0042) Monthly Status Report — September 2026 Program Execution",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-10-05",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT"
    ],
    "cdrl_numbers": [
      "CDRL A013",
      "CDRL A014",
      "CDRL A015",
      "CDRL D001"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-704F"
    ],
    "tech_stack": [
      "Ansys Twin Builder",
      "Oracle Primavera P6",
      "SGP Knowledge Base",
      "Siemens NX",
      "VxWorks 653 RTOS",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Flight Controls & Avionics",
      "Airframe Structures",
      "Program Management"
    ],
    "bluf": "This monthly program status report documents September 2026 execution, earned value metrics, and technical milestone progress for the Scale contract (FA8625-26-C-0042) across the Air Vehicle and Contracts & Data Management IPTs. The program achieved a CPI of 1.02 and SPI of 1.00 while successfully delivering CDRL A013, CDRL A014, CDRL A015, and CDRL D001 in compliance with DI-MGMT-81466A, MIL-STD-001, MIL-STD-1530D, and MIL-STD-704F.",
    "key_points": [
      "Achieved cumulative CPI of 1.02 and SPI of 1.00 maintaining an on-schedule green baseline",
      "Delivered fly-by-wire control laws (CDRL A013), radome lightning tests (CDRL A014), and 72-hour APU endurance results (CDRL A015) on schedule",
      "Complied with governing standards DI-MGMT-81466A, MIL-STD-001, MIL-STD-1530D, and MIL-STD-704F",
      "Archived all period CDRL artifacts and EVM data into Windchill PLM and indexed in SGP Knowledge Base"
    ],
    "enrichment_id": "1405e0e4eead52b87deaa27289ace7cf905e326adfff7a3cd50e9817d233c7e2",
    "source_sha256": "3907c99aa679edcc7e0daf7aa77791f20d38480657a9807744b4a45c5ac02733",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FA8625-26-C-0042_Sept2026_ProgRpt--e79aa2698c5f6807.json"
  },
  {
    "file_name": "FBW_FlightControl_Law_Rostova_v2.pdf",
    "title": "Statement of Work (SOW) — Fly-By-Wire Primary Flight Control Law & Envelope Protection",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-09-18",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team"
    ],
    "cdrl_numbers": [
      "CDRL A004",
      "CDRL A013"
    ],
    "doc_references": [
      "ICD-SAOC-02",
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "SAE AS6531"
    ],
    "tech_stack": [
      "ARINC 664 Part 7",
      "Flight Management Computer (FMC)",
      "MATLAB/Simulink",
      "SGP Knowledge Base",
      "VxWorks 653 RTOS",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Fly-By-Wire",
      "Flight Control Laws",
      "Envelope Protection",
      "Airworthiness Qualification"
    ],
    "bluf": "This Statement of Work establishes contractor engineering, integration, and qualification requirements for Fly-By-Wire Primary Flight Control Law and Envelope Protection supporting the Flight Controls & Avionics Team under contract FA8625-26-C-0042 (Scale). The tasking mandates the development of DAL-A control laws and gust-load alleviation algorithms, governing deliverable submissions for CDRL A013 and CDRL A004 under MIL-STD-001, SAE AS6531, MIL-HDBK-516C, and ICD-SAOC-02.",
    "key_points": [
      "Tasks contractor with developing and validating DAL-A fly-by-wire flight control laws and gust-load alleviation algorithms on VxWorks 653 RTOS.",
      "Governs CDRL A013 and CDRL A004 deliverable preparation and submission under FA8625-26-C-0042 (Scale).",
      "Requires technical compliance with MIL-STD-001, SAE AS6531, MIL-HDBK-516C, and ICD-SAOC-02 interface baselines.",
      "Mandates baseline data synchronization to Windchill PLM and the SAOC SGP Knowledge Base with CCB approval via Maj Elena Rostova."
    ],
    "enrichment_id": "dd50c2f1cf62c119956e68b4757ff9adf4c44ec527aae1f59ebf5f75d734ea98",
    "source_sha256": "d9808e634aa5daff6f0bb105937796b5f8f504ec9713e4345a727e76616aaf12",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FBW_FlightControl_Law_Rostova_v2--0c9059fe1b26f9b6.json"
  },
  {
    "file_name": "FFS_Crew_Trainer_Scope_Morales_edits.pdf",
    "title": "Statement of Work (SOW) — Full-Motion Flight & Mission Crew Training Simulators",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-05-11",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT"
    ],
    "cdrl_numbers": [
      "CDRL C001",
      "CDRL C002"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-PRF-29612B",
      "DI-SESS-81521B",
      "ICD-SAOC-01"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Unreal Engine 5",
      "HLA/DIS"
    ],
    "doc_topics": [
      "Flight Simulators",
      "Crew Training Devices",
      "Digital Twin",
      "Systems Engineering"
    ],
    "bluf": "This Statement of Work tasks the contractor with executing systems engineering, integration, and qualification for Full-Motion Flight & Mission Crew Training Simulators under Contract FA8625-26-C-0042 (Scale). The tasking mandates delivery of two Level-D Full-Flight Simulators and three Rear-Cabin Mission Crew Trainers governing CDRL C001 and CDRL C002 under MIL-STD-001, MIL-PRF-29612B, DI-SESS-81521B, and ICD-SAOC-01.",
    "key_points": [
      "Delivers two Level-D Full-Flight Simulators and three Rear-Cabin Mission Crew Trainers reusing Air Vehicle Digital Twin models",
      "Governs CDRL C001 (MIL-STD-001) and CDRL C002 (MIL-PRF-29612B) deliverable schedules",
      "Mandates integration with Unreal Engine 5, HLA/DIS, Windchill PLM, and the enterprise SGP Knowledge Base",
      "Requires ECP configuration changes and technical acceptance to be adjudicated by Patricia Morales (GS-15)"
    ],
    "enrichment_id": "c520b914cf8e68bc82c3a6e8c4021dcefcd8671edc4c582479e9dbb13180eb37",
    "source_sha256": "4e6b7747ce7d8326967812b92b9c4f8baa3e4b87bc4b90d6410fd4e8376c5ea5",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FFS_Crew_Trainer_Scope_Morales_edits--49e87aa5058c5882.json"
  },
  {
    "file_name": "FMECA_Reliability_Spec_80979B_v2.pdf",
    "title": "Failure Modes, Effects, and Criticality Analysis (FMECA) & Reliability Report Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-03-10",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team"
    ],
    "cdrl_numbers": [
      "CDRL C003",
      "CDRL C004"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-1629A",
      "MIL-STD-3034A",
      "SAE JA1011"
    ],
    "tech_stack": [
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Condition-Based Maintenance",
      "FMECA",
      "Reliability Engineering",
      "Sustainment & Logistics"
    ],
    "bluf": "This Data Item Description defines content, formatting, and machine-readable data schema requirements for FMECA reliability reporting and LRU criticality tracking under Contract FA8625-26-C-0042 (Scale). It governs deliverable CDRL C004 and informs CBM+ prognostics for CDRL C003 in accordance with MIL-STD-001, MIL-STD-1629A, MIL-STD-3034A, and SAE JA1011.",
    "key_points": [
      "Governs CDRL C004 and informs CBM+ prognostics under CDRL C003",
      "Mandates compliance with MIL-STD-001, MIL-STD-1629A, MIL-STD-3034A, and SAE JA1011",
      "Standardizes machine-readable LRU criticality tables for ingestion into Windchill PLM and SGP Knowledge Base",
      "Supports baseline compliance verification for Functional and Physical Configuration Audits (FCA/PCA)"
    ],
    "enrichment_id": "74212f6eaccceb3150960d55bc417b43a5a644d97f7a5c8d79a2d481f057e0a4",
    "source_sha256": "51fe306e8beb8f9355b29bb0db966fcc4b6f74d5d2e752f30dbe5aea89052939",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "FMECA_Reliability_Spec_80979B_v2--ae6530dd8a658fc8.json"
  },
  {
    "file_name": "GST_Sim_CBM_Sync_082526_minutes_v2.pdf",
    "title": "Ground Support & Training IPT — Level-D Simulator Concurrency & CBM+ Telemetry Sync",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-08-25",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team"
    ],
    "cdrl_numbers": [
      "CDRL A005",
      "CDRL C001",
      "CDRL C003",
      "CDRL C004",
      "CDRL D001"
    ],
    "doc_references": [
      "DI-SESS-80979B",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Unreal Engine 5",
      "HLA/DIS",
      "ARINC 664 Part 7",
      "PostgreSQL",
      "SGP Knowledge Base",
      "Windchill PLM",
      "VxWorks 653 RTOS"
    ],
    "doc_topics": [
      "Flight Simulation",
      "Condition-Based Maintenance",
      "Digital Twin",
      "Telemetry Architecture"
    ],
    "bluf": "This memorandum documents key technical decisions and deliverable tracking from the Ground Support & Training IPT synchronization meeting under Contract FA8625-26-C-0042 (Scale). Chaired by Patricia Morales (GS-15), the team froze Unreal Engine 5 simulator visuals, aligned CBM+ telemetry schemas, and assigned deliverable actions across CDRLs A005, C001, C003, C004, and D001 in accordance with DI-SESS-80979B and MIL-STD-001.",
    "key_points": [
      "Chaired by Patricia Morales (GS-15) for Contract FA8625-26-C-0042 (Scale)",
      "Froze Unreal Engine 5 visuals baseline for Factory Acceptance Testing (FAT)",
      "Aligned PostgreSQL and SGP Knowledge Base telemetry schemas with FMECA tables",
      "Assigned deliverable actions across CDRL A005, CDRL C001, CDRL C003, CDRL C004, and CDRL D001"
    ],
    "enrichment_id": "9d1527fa4e0dfe1efb880142ab3fa9b3086ad4f66f9c7afa7be5c8941260ad93",
    "source_sha256": "77bea90ecd5bd175bdac391145a14cb5abddb3454da25de655013d954ffaf519",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "GST_Sim_CBM_Sync_082526_minutes_v2--a8783ce9155d17fa.json"
  },
  {
    "file_name": "GST_VR_Freeze_DMSMS_102026_FINAL.pdf",
    "title": "Ground Support & Training IPT — VR Maintainer Trainer Design Freeze & DMSMS Spares Review",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-10-20",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team"
    ],
    "cdrl_numbers": [
      "CDRL C004",
      "CDRL C005",
      "CDRL C006"
    ],
    "doc_references": [
      "MIL-PRF-29612B",
      "DI-SESS-80979B",
      "MIL-STD-3034A",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Unreal Engine 5",
      "Windchill PLM",
      "SGP Knowledge Base",
      "PostgreSQL"
    ],
    "doc_topics": [
      "VR Maintainer Trainer",
      "DMSMS Spares",
      "Ground Support & Training",
      "Digital Twin"
    ],
    "bluf": "This document records the meeting minutes and technical baseline decisions ratified by the Ground Support & Training IPT under Contract FA8625-26-C-0042 (Scale). The working group approved the Unreal Engine 5 VR Maintainer Trainer design freeze, authorized lifetime-buy spares for 14 obsolete avionics components, and tracked deliverables CDRL C004, CDRL C005, and CDRL C006.",
    "key_points": [
      "Approved VR Maintainer Trainer baseline and CAD import via Windchill PLM into Unreal Engine 5",
      "Authorized lifetime-buy procurement for 14 obsolete DMSMS avionics components",
      "Tracked deliverable compliance across CDRL C004, CDRL C005, and CDRL C006",
      "Meeting proceedings and technical actions certified by Patricia Morales (GS-15) on 2026-10-20"
    ],
    "enrichment_id": "bf9dedf67d0ecfdf0ab8643818687343ee41c66fe86f0adcbd592a0433138d6b",
    "source_sha256": "f878cfc063b5a0547425f0edea3c9b8b34939c817653d4b8c3c9be670eca4c79",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "GST_VR_Freeze_DMSMS_102026_FINAL--d28ffba6889bce8b.json"
  },
  {
    "file_name": "HEMP_E3_Test_Spec_81542B_Thorne.pdf",
    "title": "Electromagnetic Environmental Effects (E3) & HEMP Verification Test Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Dr. Aris Thorne",
    "document_date": "2026-04-15",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL A011",
      "CDRL A014",
      "CDRL B002"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-464D",
      "MIL-STD-461G",
      "ICD-SAOC-01",
      "ICD-SAOC-03"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Ansys HFSS",
      "MATLAB/Simulink",
      "FAB-T",
      "AN/ALQ-257 Viper Shield"
    ],
    "doc_topics": [
      "Electromagnetic Environmental Effects",
      "High-Altitude Electromagnetic Pulse",
      "Subsystem Hardening",
      "Shielding Verification"
    ],
    "bluf": "This Data Item Description defines the mandatory content, formatting, and data schema requirements for contractor E3 and HEMP verification test reporting under Contract FA8625-26-C-0042 (Scale). It formally governs the delivery of CDRL A011, CDRL A014, and CDRL B002 in accordance with MIL-STD-001, MIL-STD-464D, and MIL-STD-461G.",
    "key_points": [
      "Governs CDRLs A011, A014, and B002 under FA8625-26-C-0042 (Scale)",
      "Mandates Ansys HFSS correlation & 80 dB shielding proof",
      "Establishes baseline compliance with MIL-STD-001, MIL-STD-464D, MIL-STD-461G, ICD-SAOC-01, and ICD-SAOC-03",
      "Requires structured relational data deliverables for ingestion into Windchill PLM and the SGP Knowledge Base"
    ],
    "enrichment_id": "2ab936a044e78ced73ee7fa15d4d2cd371ca4b94c2705331925767e9d345e9dd",
    "source_sha256": "60b4e9390498aec4a946b52d20a501ca13d97b981a90a663ce3d9cf76d87870c",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "HEMP_E3_Test_Spec_81542B_Thorne--221a6d016c2d1cbd.json"
  },
  {
    "file_name": "Hybrid_RAG_SQL_IVV_Sterling_111426.pdf",
    "title": "Performance Work Statement (PWS) — Independent Verification & Validation (IV&V) of Hybrid RAG & SQL Agent",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Keziah Sterling (GS-13)",
    "document_date": "2026-11-14",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > Financial & Earned Value Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D005"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "ICD-SAOC-04",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Donovan AI",
      "PostgreSQL",
      "Reducto",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Configuration Management",
      "Data Library",
      "Hybrid RAG & SQL",
      "Independent Verification & Validation"
    ],
    "bluf": "This Performance Work Statement defines independent verification and validation requirements for the SAOC Data Library hybrid RAG and Text-to-SQL pipeline across the Scale and Aegis-Net efforts. It governs CDRL D001 and CDRL D005 deliverables in accordance with MIL-STD-001, ICD-SAOC-04, and DI-MGMT-81466A under the Contracts & Data Management IPT.",
    "key_points": [
      "Defines IV&V accuracy, latency, and token-cost benchmarking for the SAOC Data Library Text-to-SQL and SGP hybrid retrieval pipeline",
      "Benchmarks SQL-scoped hybrid RAG versus raw vector baseline across Scale and Aegis-Net contracts",
      "Governs CDRL D001 under ICD-SAOC-04 and CDRL D005 under MIL-STD-001",
      "Integrates and verifies tooling across Windchill PLM, SGP Knowledge Base, Donovan AI, PostgreSQL, and Reducto"
    ],
    "enrichment_id": "a07b62cd380569f6054b1d353f03511392a2a76c4b963f4da0ee5feae69df32d",
    "source_sha256": "8ba15a4615714e4b3d8f780ee8e3d7e515b998453a6761563a05f86cf03fd903",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Hybrid_RAG_SQL_IVV_Sterling_111426--3d6ce4af8364da8c.json"
  },
  {
    "file_name": "JEB_Weight_TrailingWire_110326_MD.pdf",
    "title": "Joint Engineering & Sustainment Board — Radome Lightning, Trailing Wire & Weight Reserve Alignment",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-11-03",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT"
    ],
    "cdrl_numbers": [
      "CDRL A002",
      "CDRL A014",
      "CDRL B009",
      "CDRL C001"
    ],
    "doc_references": [
      "ICD-SAOC-01",
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-464D"
    ],
    "tech_stack": [
      "Ansys Twin Builder",
      "SGP Knowledge Base",
      "Siemens NX",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Mass Properties",
      "Lightning Protection",
      "Aerodynamic Drag Modeling",
      "Flight Simulation"
    ],
    "bluf": "This memorandum records cross-branch engineering governance decisions from the Joint Engineering & Sustainment Board under Contract FA8625-26-C-0042 (Scale). The board ratified the preservation of a +1,520 lb aircraft weight reserve, synchronized LF/VLF drag models across simulation baselines, and aligned CDRLs A002, A014, B009, and C001 against governing standards.",
    "key_points": [
      "Preserved +1,520 lb aircraft weight reserve",
      "Synced LF/VLF drag tables into Digital Twin & Level-D simulator",
      "Adjudicated compliance against MIL-STD-1530D, MIL-STD-464D, MIL-STD-001, and ICD-SAOC-01",
      "Assigned tracking and actions for CDRLs A002, A014, B009, and C001 to Air Vehicle IPT"
    ],
    "enrichment_id": "2ee81d73fb365c44abe5d369fc1a32169fdde97d45e7fa985d79342fde4a672e",
    "source_sha256": "717af90a76b98237ba8a5c7868d6676e7437aa54ee439debf31b2a0bc4073c02",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "JEB_Weight_TrailingWire_110326_MD--93561a4f73914dae.json"
  },
  {
    "file_name": "LF_VLF_Trailing_Wire_Jenkins_1009.pdf",
    "title": "Statement of Work (SOW) — Low-Frequency / Very-Low-Frequency (LF/VLF) Trailing Wire Antenna System",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-10-09",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B001",
      "CDRL B009"
    ],
    "doc_references": [
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "MIL-STD-461G",
      "MIL-STD-464D"
    ],
    "tech_stack": [
      "EHF/LF/VLF Terminals",
      "High-Power Transmit Set (HPTS)",
      "MATLAB/Simulink",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "LF/VLF Antennas",
      "NC3 Communications",
      "Electromagnetic Environmental Effects",
      "Airframe Integration"
    ],
    "bluf": "This Statement of Work establishes systems engineering, mechanical reel-out aerodynamics, high-voltage corona suppression, and High-Power Transmit Set integration requirements for the LF/VLF Trailing Wire Antenna System under contract FA8625-26-C-0042 (Scale). It governs the delivery of CDRL B001 and CDRL B009 in accordance with MIL-STD-001, MIL-STD-461G, MIL-STD-464D, and MIL-HDBK-516C.",
    "key_points": [
      "Defines mechanical reel-out aerodynamics, high-voltage corona suppression, and HPTS matching for the LF/VLF dual-wire trailing antenna",
      "Spans engineering collaboration across Mission Systems IPT and Air Vehicle IPT stakeholders",
      "Governs deliverable submissions for CDRL B001 and CDRL B009 managed via Windchill PLM and SGP Knowledge Base",
      "Enforces strict design and qualification compliance with MIL-STD-001, MIL-STD-461G, MIL-STD-464D, and MIL-HDBK-516C"
    ],
    "enrichment_id": "2bd5fe69f55ee6042a5ca2237c084e165e2d7966623f1e0440bff6dccac59e23",
    "source_sha256": "2c38a8e196a800a2ace3fb8325df9a274830b48a7cbdb4ce6ec556922e112f16",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "LF_VLF_Trailing_Wire_Jenkins_1009--3a8197246ff3eef0.json"
  },
  {
    "file_name": "Mass_Properties_Control_81501B_MD.pdf",
    "title": "Aircraft Weight & Balance and Mass Properties Control Report Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-04-28",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team"
    ],
    "cdrl_numbers": [
      "CDRL A002",
      "CDRL A010"
    ],
    "doc_references": [
      "DI-MGMT-81501B",
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "MIL-STD-1530D"
    ],
    "tech_stack": [
      "Ansys Twin Builder",
      "SGP Knowledge Base",
      "Siemens NX",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Aircraft Weight and Balance",
      "Mass Properties Control",
      "Airframe Structures",
      "Data Item Description"
    ],
    "bluf": "This Data Item Description tailors DI-MGMT-81501B to govern subsystem weight-margin accounting and center-of-gravity tracking for the Air Vehicle IPT under Contract FA8625-26-C-0042 (Scale). It enforces deliverable criteria for CDRL A002 and CDRL A010 in compliance with MIL-STD-001, MIL-STD-1530D, and MIL-HDBK-516C.",
    "key_points": [
      "Governs CDRL A002 and CDRL A010 under MIL-STD-001, MIL-STD-1530D, and MIL-HDBK-516C",
      "Tracks center-of-gravity envelope and +1,450 lb weight reserve inside Windchill PLM",
      "Mandates native model exports and baselines from Siemens NX and Ansys Twin Builder",
      "Populates structured governance tables for Reducto parsing and SGP Knowledge Base indexing"
    ],
    "enrichment_id": "db8eeb965fcfa76dd92221a4bbfb390a957f36a8918fb973e2f59d7b37b5a8f0",
    "source_sha256": "c069a5728a30d8fd9dc856b19410596560349c4a6f1b1c3de978cf300481d1d2",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Mass_Properties_Control_81501B_MD--420fb9108fd2ad38.json"
  },
  {
    "file_name": "MBSE_Schematics_Std_81248B_v4.pdf",
    "title": "System/Subsystem Interface Control Document (ICD) & Schematics Standard",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-02-24",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D002",
      "CDRL A004"
    ],
    "doc_references": [
      "MIL-STD-001",
      "EIA-649C",
      "ICD-SAOC-01",
      "ICD-SAOC-02",
      "ICD-SAOC-03",
      "ICD-SAOC-04"
    ],
    "tech_stack": [
      "Cameo Systems Modeler",
      "Windchill PLM",
      "SGP Knowledge Base"
    ],
    "doc_topics": [
      "Model-Based Systems Engineering",
      "Interface Control Documents",
      "Configuration Management",
      "Data Item Descriptions"
    ],
    "bluf": "This Data Item Description tailors DI-SESS-81248B to establish mandatory SysML model-based interface definitions and machine-readable data schemas for the SAOC Program Management Office across the Scale and Aegis-Net contracts. It governs CDRL D001, CDRL D002, and CDRL A004 deliverables in accordance with MIL-STD-001, EIA-649C, and ICD-SAOC-01 through ICD-SAOC-04 baselines.",
    "key_points": [
      "Tailors DI-SESS-81248B to mandate SysML model-based interface definitions in Cameo Systems Modeler",
      "Governs CDRL D001, CDRL D002, and CDRL A004 across Scale (FA8625-26-C-0042) and Aegis-Net (FA8625-25-D-0019)",
      "Standardizes interface baselines ICD-SAOC-01 through ICD-SAOC-04 under MIL-STD-001 and EIA-649C",
      "Mandates native model and schema exports into Windchill PLM and SGP Knowledge Base"
    ],
    "enrichment_id": "6160af96a75bbfc30376170b73ea4bcd814e4308593ebefa7bfa6bb9041ad7ff",
    "source_sha256": "1de2ef6af6831b26a72039e0c67f04b5bb657a140a5addaa6f12930d48011df3",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "MBSE_Schematics_Std_81248B_v4--4e9399073c03bad4.json"
  },
  {
    "file_name": "MissionDeck_16g_Seating_O2_110626.pdf",
    "title": "Performance Work Statement (PWS) — Executive Mission Deck Ergonomics, Crashworthy Seating & Oxygen",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-11-06",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT"
    ],
    "cdrl_numbers": [
      "CDRL A012",
      "CDRL A016"
    ],
    "doc_references": [
      "MIL-HDBK-516C",
      "MIL-STD-001",
      "MIL-STD-1474E",
      "MIL-STD-1530D",
      "STEP AP242"
    ],
    "tech_stack": [
      "SGP Knowledge Base",
      "Siemens NX",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Airworthiness Qualification",
      "Crashworthy Seating",
      "Emergency Oxygen Systems",
      "Mission Deck Ergonomics"
    ],
    "bluf": "This Performance Work Statement defines requirements for 16g dynamic crashworthy seating, LOX/OBOGS emergency oxygen distribution, and battle-staff console ergonomics for the SAOC upper and main mission decks under contract FA8625-26-C-0042 (Scale). It governs the delivery of CDRL A016 and CDRL A012 in accordance with MIL-STD-001, MIL-STD-1474E, MIL-HDBK-516C, and MIL-STD-1530D.",
    "key_points": [
      "Defines 16g dynamic crashworthy seating and LOX/OBOGS emergency oxygen distribution for upper and main mission decks",
      "Governs deliverables CDRL A016 under MIL-STD-001 and CDRL A012 under MIL-STD-1474E",
      "Mandates engineering baselines and CAD models managed in Windchill PLM and Siemens NX",
      "Requires formal ECP submittal to Col Marcus Duncan for CCB adjudication on cross-IPT modifications"
    ],
    "enrichment_id": "c1493b7c677869452c792dc2d712c6a2c5c4dac563becdfe33842d255bdff641",
    "source_sha256": "c0552d6a05477d3771e6e495eacfc7d9415dd132a54e8f5898a3615e5911593a",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "MissionDeck_16g_Seating_O2_110626--6168b12d5ba42373.json"
  },
  {
    "file_name": "MS_PTW_Antenna_AI_Sync_101526.pdf",
    "title": "Mission Systems IPT — PTW Anti-Jam SATCOM, LF/VLF Antenna & Airborne Donovan AI Sync",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-10-15",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B007",
      "CDRL B008",
      "CDRL B009",
      "CDRL B010"
    ],
    "doc_references": [
      "MIL-STD-188-165A",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Protected Tactical Waveform",
      "High-Power Transmit Set",
      "Donovan AI",
      "SGP Knowledge Base",
      "Red Hat OpenShift",
      "Anchore Grype",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Anti-Jam Communications",
      "Artificial Intelligence",
      "NC3 Systems",
      "Cybersecurity"
    ],
    "bluf": "This memorandum records technical decisions from the Mission Systems IPT sync regarding PTW anti-jam modem trials, LF/VLF antenna corona limits, and Donovan AI citation guardrails across the Scale and Aegis-Net contracts. The working group tracked action items for CDRL B007 through CDRL B010 in compliance with MIL-STD-188-165A, DoDI 8510.01, NIST SP 800-53 Rev 5, and MIL-STD-001.",
    "key_points": [
      "Verified PTW modem lock in <1.2 seconds",
      "Mandated zero-egress Donovan AI & Grype SBOM gate",
      "Governs deliverable tracking for CDRL B007, CDRL B008, CDRL B009, and CDRL B010",
      "Chaired by Lt Col Sarah Jenkins across FA8625-26-C-0042 and FA8625-25-D-0019"
    ],
    "enrichment_id": "e899ae04fd510c1d9beafbeeec45dea404d84dadacaa48ae1e48acceb5f7d708",
    "source_sha256": "f642f416f892ff64a4bbae1b597d4264ca5700f4ff3d94a694f218dbba01d941",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "MS_PTW_Antenna_AI_Sync_101526--a38bbde2d8295fbf.json"
  },
  {
    "file_name": "MS_WG_ATO_Crypto_Notes_June12.pdf",
    "title": "Mission Systems IPT — Tactical Cloud ATO, Crypto Keying & Cross-Domain Guard Working Group",
    "doc_type": "IPT Meeting Minutes",
    "doc_category": "Governance",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-06-12",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B002",
      "CDRL B003",
      "CDRL B004"
    ],
    "doc_references": [
      "CNSSI 1253",
      "DI-IPSC-81433A",
      "DI-IPSC-81442A",
      "MIL-STD-001",
      "MIL-STD-461G",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "Donovan AI",
      "KG-175D Encryptor",
      "Link-16",
      "PostgreSQL",
      "Radiant Mercury",
      "Red Hat OpenShift",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Tactical Cloud ATO",
      "Cross-Domain Solutions",
      "Cryptographic Keying",
      "Mission Systems Governance"
    ],
    "bluf": "This memorandum documents the Mission Systems IPT working group session addressing tactical cloud ATO evidence, Radiant Mercury cross-domain guard filtering, and depot OpenShift troubleshooting under contracts FA8625-26-C-0042 (Scale) and FA8625-25-D-0019 (Aegis-Net). Chaired by Lt Col Sarah Jenkins, the working group ratified testing outcomes and assigned follow-up actions tied to CDRL B002, CDRL B003, and CDRL B004.",
    "key_points": [
      "BMC2 COP tested at 12,000 tracks/sec",
      "Action items assigned for Radiant Mercury filtering and SBOM compliance",
      "Chaired and approved by Lt Col Sarah Jenkins on 2026-06-12",
      "Tracks deliverable actions across CDRL B002, CDRL B003, and CDRL B004"
    ],
    "enrichment_id": "1741ff3c6168c9c9910f37aec9d5e72001078bd52c6ff0a3aa79fbb4a18229a1",
    "source_sha256": "b4ca9a860033bdd987ca1092fed9c323fee547a459200f4b46687ac226d33244",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "MS_WG_ATO_Crypto_Notes_June12--233962f4377771c8.json"
  },
  {
    "file_name": "MultiINT_COP_Fusion_Vance_080426.pdf",
    "title": "Performance Work Statement (PWS) — Multi-INT Sensor Fusion & Executive Battle Staff COP",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "David Vance (GS-14)",
    "document_date": "2026-08-04",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team"
    ],
    "cdrl_numbers": [
      "CDRL B004",
      "CDRL B006"
    ],
    "doc_references": [
      "DI-IPSC-81433A",
      "ICD-SAOC-02",
      "MIL-STD-001",
      "MIL-STD-6016"
    ],
    "tech_stack": [
      "Apache Kafka",
      "Donovan AI",
      "Link-16",
      "PostGIS",
      "PostgreSQL",
      "Red Hat OpenShift",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Battle Management C2",
      "Common Operating Picture",
      "Multi-INT Integration",
      "Sensor Fusion"
    ],
    "bluf": "This Performance Work Statement defines contractor engineering, integration, and verification requirements for the Multi-INT Sensor Fusion & Executive Battle Staff Common Operating Picture under contract FA8625-25-D-0019 (Aegis-Net) for the Battle Management C2 Team. It governs deliverables CDRL B004 and CDRL B006 in accordance with MIL-STD-001, MIL-STD-6016, DI-IPSC-81433A, and ICD-SAOC-02 utilizing Red Hat OpenShift, Apache Kafka, PostGIS, and Donovan AI.",
    "key_points": [
      "Expands BMC2 Common Operating Picture to fuse OPIR, Link-16, and Blue Force Tracker feeds under Aegis-Net",
      "Governs CDRL B006 under MIL-STD-001 and CDRL B004 under MIL-STD-6016",
      "Requires baseline management via Windchill PLM and synchronization with the enterprise SGP Knowledge Base",
      "Mandates formal ECP submissions to David Vance (GS-14) for Configuration Control Board adjudication"
    ],
    "enrichment_id": "7d0b30becec7cdd2baf022744a524339a3d960a16db9614a6a9e52734f6d3fb4",
    "source_sha256": "98d5e899efef2adeaa9cf722f09e988ea5a8c0f06fa04d744af95f39bca72533",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "MultiINT_COP_Fusion_Vance_080426--8ccdb2817096d39a.json"
  },
  {
    "file_name": "NC3_Terminal_Req_Package_RevB_signed.pdf",
    "title": "Performance Work Statement (PWS) — Nuclear Command, Control, and Communications (NC3) Terminal Integration",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-03-19",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B001",
      "CDRL B002"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-188-165A",
      "MIL-STD-461G",
      "CNSSI 1253"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "FAB-T",
      "High-Power Transmit Set (HPTS)",
      "KG-175D Encryptor",
      "EHF/LF/VLF Terminals"
    ],
    "doc_topics": [
      "NC3 Communications",
      "Terminal Integration",
      "Satellite Communications",
      "Systems Engineering"
    ],
    "bluf": "This Performance Work Statement defines contractor engineering, integration, verification, and configuration management requirements for Nuclear Command, Control, and Communications (NC3) Terminal Integration supporting the NC3 Communications Team under Contract FA8625-26-C-0042 (Scale). The effort governs the delivery of CDRL B001 and CDRL B002 in compliance with MIL-STD-001, MIL-STD-188-165A, MIL-STD-461G, and CNSSI 1253.",
    "key_points": [
      "Establishes engineering requirements to field EMP-hardened EHF and LF/VLF NC3 satellite terminals under Contract FA8625-26-C-0042 (Scale)",
      "Governs deliverable submissions for CDRL B001 under MIL-STD-001 and CDRL B002 under MIL-STD-188-165A",
      "Mandates integration and verification of FAB-T, High-Power Transmit Set (HPTS), and KG-175D Encryptor subsystems within Windchill PLM and SGP Knowledge Base",
      "Requires ECP submissions across IPT boundaries to be adjudicated by Lt Col Sarah Jenkins via the Configuration Control Board"
    ],
    "enrichment_id": "3041b254195f5193a3d156e66fe90da372688a00a5f28825b994e7593f0c32f5",
    "source_sha256": "3c71fb31392348f085cfa59084eb2b0e2cdc5dc55a5971ce54316f9424b8a2a8",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "NC3_Terminal_Req_Package_RevB_signed--726ebb71d0e20a3e.json"
  },
  {
    "file_name": "Oct2026_Sustainment_NC3_Update_1104.pdf",
    "title": "Scale & Aegis-Net Monthly Status Report - October 2026 Sustainment, NC3 & Data Governance",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-11-04",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT"
    ],
    "cdrl_numbers": [
      "CDRL C005",
      "CDRL C006",
      "CDRL D004"
    ],
    "doc_references": [
      "MIL-PRF-29612B",
      "MIL-STD-3034A",
      "EIA-649C",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Unreal Engine 5",
      "Windchill PLM",
      "SGP Knowledge Base",
      "Donovan AI",
      "PostgreSQL"
    ],
    "doc_topics": [
      "Monthly Program Status",
      "Sustainment & Logistics",
      "Data Governance",
      "VR Training Systems",
      "DMSMS Management"
    ],
    "bluf": "This monthly program status report summarizes October 2026 sustainment, NC3, and data governance technical progress and EVM performance across the Scale and Aegis-Net efforts for the Ground Support & Training IPT and Contracts & Data Management IPT. Key milestones achieved include delivering the VR Maintainer Trainer, executing DMSMS lifetime-buys, and closing 100% of data rights across CDRL C005, CDRL C006, and CDRL D004.",
    "key_points": [
      "Delivered VR Maintainer Trainer under CDRL C005 aligned with MIL-PRF-29612B",
      "Executed DMSMS spares and lifetime-buy actions under CDRL C006 aligned with MIL-STD-3034A",
      "Achieved 100% GPR Data Rights closure under CDRL D004 aligned with EIA-649C",
      "Maintained zero unmitigated critical-path schedule blockers at period close"
    ],
    "enrichment_id": "db5fbc785fe9cfec3da1d07b151e00024822ee200dd6a3e05c19eee6bd431e8c",
    "source_sha256": "19c3c75ffe3660c288b7e49c1d9cf8bbc6f24f4229d6a8c9f797f90c8f569b88",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Oct2026_Sustainment_NC3_Update_1104--6b6ddd6306e0dc23.json"
  },
  {
    "file_name": "OMS_Avionics_Backbone_Draft_030226_JD.pdf",
    "title": "Statement of Work (SOW) — Open Mission Systems (OMS) Avionics Backbone & Flight Controls",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-03-02",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL A004",
      "CDRL A005"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-1553B",
      "SAE AS6531",
      "ICD-SAOC-02",
      "DI-IPSC-81442A"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "VxWorks 653 RTOS",
      "ARINC 664 Part 7",
      "Flight Management Computer (FMC)"
    ],
    "doc_topics": [
      "Open Mission Systems",
      "Avionics Backbone",
      "Flight Controls",
      "Hardware-in-the-Loop Testing"
    ],
    "bluf": "This Statement of Work defines engineering, baseline integration, hardware-in-the-loop testing, and qualification requirements for the Open Mission Systems avionics backbone and flight controls under contract FA8625-26-C-0042 (Scale) for the Flight Controls & Avionics Team. The contractor is tasked with delivering CDRL A001, CDRL A004, and CDRL A005 in compliance with MIL-STD-001, MIL-STD-1553B, SAE AS6531, and ICD-SAOC-02 baselines.",
    "key_points": [
      "Governs Open Mission Systems (OMS) avionics backbone and flight controls under contract FA8625-26-C-0042 (Scale)",
      "Mandates integration across VxWorks 653 RTOS, ARINC 664 Part 7, and Flight Management Computer (FMC) environments",
      "Requires delivery of CDRL A001, CDRL A004, and CDRL A005 synchronized via Windchill PLM and SGP Knowledge Base",
      "Configuration changes and technical deliverable acceptances are governed by Maj Elena Rostova"
    ],
    "enrichment_id": "639dafdf429ad4ced3658c38d816b5ff8a06ef5f4c632b5b11d5003d4a55fc41",
    "source_sha256": "bcb0de46e3c971bb90f09aa8ae9c2d0407dede2ba0b4456a510c15cca6e3983e",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "OMS_Avionics_Backbone_Draft_030226_JD--dc312f3b45213132.json"
  },
  {
    "file_name": "PMAT_FlightLine_Diagnostics_Chen_v1.pdf",
    "title": "Statement of Work (SOW) — Portable Maintenance Access Terminal (PMAT) & Flight-Line Diagnostics",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Robert Chen",
    "document_date": "2026-11-10",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team"
    ],
    "cdrl_numbers": [
      "CDRL C003",
      "CDRL C007"
    ],
    "doc_references": [
      "DI-IPSC-81442A",
      "ICD-SAOC-03",
      "MIL-STD-001",
      "MIL-STD-3034A"
    ],
    "tech_stack": [
      "AN/ALQ-257 Viper Shield",
      "Cosign",
      "CycloneDX SBOM",
      "PostgreSQL",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Flight-Line Diagnostics",
      "Depot Maintenance",
      "Mission Data File Loading",
      "Portable Maintenance Access Terminal"
    ],
    "bluf": "This Statement of Work tasks the contractor with engineering, integrating, and verifying ruggedized Portable Maintenance Access Terminals and flight-line diagnostics under contract FA8625-26-C-0042 (Scale) for the Depot Maintenance Team. It establishes compliance baselines for CDRL C007 and CDRL C003 deliverables in accordance with MIL-STD-001, MIL-STD-3034A, and ICD-SAOC-03.",
    "key_points": [
      "Tasks contractor with delivering ruggedized PMATs for flight-line fault download and Cosign-verified MDF loading",
      "Governs CDRL C007 and CDRL C003 deliverable baselines under MIL-STD-001 and MIL-STD-3034A",
      "Mandates baseline management in Windchill PLM synchronized with the enterprise SGP Knowledge Base",
      "Design qualification requires integration with CycloneDX SBOM, PostgreSQL, and AN/ALQ-257 Viper Shield"
    ],
    "enrichment_id": "da8f67a0ab9c7c2d95e6b72a272d92ec997fcf2ed0deb9549d1ccaac914e22b5",
    "source_sha256": "4187323cee75742e5d2504bad097db2f29551c1fbeb9ab5745afb71c341acde3",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "PMAT_FlightLine_Diagnostics_Chen_v1--75c120df6e2a335f.json"
  },
  {
    "file_name": "Power_Thermal_250kVA_VFSG_v1.4.pdf",
    "title": "Performance Work Statement (PWS) — High-Capacity Airborne Electrical Power & Thermal Cooling",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Dr. Aris Thorne",
    "document_date": "2026-04-22",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT"
    ],
    "cdrl_numbers": [
      "CDRL A006",
      "CDRL A007"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-704F",
      "MIL-HDBK-516C"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "MATLAB/Simulink",
      "Variable Frequency Starter Generators",
      "PAO Liquid Cooling"
    ],
    "doc_topics": [
      "Electrical Power Systems",
      "Thermal Management",
      "Air Vehicle Integration",
      "Airworthiness Qualification"
    ],
    "bluf": "This Performance Work Statement defines systems engineering, interface definition, qualification testing, and baseline integration requirements for high-capacity airborne electrical power and thermal cooling under contract FA8625-26-C-0042 (Scale). Work is sponsored by the Propulsion & Power Team and governs Electrical Load Analysis (CDRL A006) and thermal models (CDRL A007) in compliance with MIL-STD-001, MIL-STD-704F, and MIL-HDBK-516C.",
    "key_points": [
      "Qualifies four 250-kVA Variable Frequency Starter Generators (VFSGs) and PAO liquid cooling upgrades",
      "Mandates baseline compliance with MIL-STD-001, MIL-STD-704F, and MIL-HDBK-516C airworthiness standards",
      "Governs formal delivery of CDRL A006 and CDRL A007 into Windchill PLM and SGP Knowledge Base",
      "Requires all inter-IPT design changes and ECPs to be submitted to Dr. Aris Thorne for CCB adjudication"
    ],
    "enrichment_id": "7b2f21860faaa3e794f4ecb54895e0ceabe7c5fcad31a244caf9a2c4d31130ce",
    "source_sha256": "327e821d35536d165fb7703968711455f9d7e89a50b83da932250d10e1809ea4",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Power_Thermal_250kVA_VFSG_v1.4--70a456824669dc3d.json"
  },
  {
    "file_name": "PTW_AntiJam_Modem_Upgrade_091426.pdf",
    "title": "Performance Work Statement (PWS) — Advanced Satellite Anti-Jam Modem & EHF Waveform Upgrade",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-09-14",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B001",
      "CDRL B007"
    ],
    "doc_references": [
      "CNSSI 1253",
      "MIL-STD-001",
      "MIL-STD-188-165A",
      "MIL-STD-461G"
    ],
    "tech_stack": [
      "FAB-T",
      "KG-175D Encryptor",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Anti-Jam Communications",
      "Protected Tactical Waveform",
      "EHF Satellite Communications",
      "Mission Systems Integration"
    ],
    "bluf": "This Performance Work Statement defines anti-jam EHF waveform and Protected Tactical Waveform (PTW) modem upgrade requirements for the NC3 Communications Team under the Scale contract (FA8625-26-C-0042). It establishes technical qualification criteria and governs CDRL B001 and CDRL B007 deliverables in compliance with MIL-STD-001, MIL-STD-188-165A, MIL-STD-461G, and CNSSI 1253.",
    "key_points": [
      "Deploys Protected Tactical Waveform (PTW) and upgrades advanced satellite anti-jam modem capabilities",
      "Governs deliverable submissions for CDRL B001 and CDRL B007 under DD Form 1423",
      "Mandates integration and verification of FAB-T and KG-175D Encryptor subsystems",
      "Requires baseline management in Windchill PLM and synchronization with the SGP Knowledge Base"
    ],
    "enrichment_id": "5ea46b49d30741893c6e8dd23a6e24bb052b4d91157047675ae3c659e5363f10",
    "source_sha256": "d7a938a5d07adcad6470951b5932493ac0e23e2243caa27b8b6e52647cc3cadf",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "PTW_AntiJam_Modem_Upgrade_091426--58ac8b675702725f.json"
  },
  {
    "file_name": "RMF_OSCAL_POAM_Spec_82001A_v2.pdf",
    "title": "Cybersecurity Plan of Action & Milestones (POA&M) and RMF Assessment Artifact Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)",
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Capt Liam O'Connor",
    "document_date": "2026-03-30",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL B003",
      "CDRL B005",
      "CDRL B008"
    ],
    "doc_references": [
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "NIST SP 800-207",
      "CNSSI 1253",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Red Hat OpenShift",
      "Keycloak",
      "HashiCorp Vault",
      "Anchore Grype",
      "CycloneDX SBOM"
    ],
    "doc_topics": [
      "Cybersecurity",
      "Risk Management Framework",
      "Zero Trust Architecture",
      "Plan Of Action And Milestones"
    ],
    "bluf": "This Data Item Description specifies requirements for machine-readable Risk Management Framework evidence, POA&M tracking, and Zero-Trust control inheritance supporting the Cyber & Crypto Team under Contracts FA8625-25-D-0019 and FA8625-26-C-0042. It establishes mandatory delivery baselines for CDRL B003, CDRL B005, and CDRL B008 in accordance with DoDI 8510.01, NIST SP 800-53 Rev 5, and CNSSI 1253.",
    "key_points": [
      "Governs CDRL B003, CDRL B005, and CDRL B008 deliverable packages",
      "Mandates NIST OSCAL JSON exports and Anchore Grype scan evidence",
      "Enforces compliance against DoDI 8510.01, NIST SP 800-53 Rev 5, and CNSSI 1253",
      "Requires integration with Red Hat OpenShift, Keycloak, HashiCorp Vault, and CycloneDX SBOM"
    ],
    "enrichment_id": "526e16e54d377cf4755e88f202ab91c182bb4ab7c76952d4f0f171eeda5ca006",
    "source_sha256": "a428f625c110e16e1d332601a176fd9045992ea97e59dd2d7fecdda474adebd8",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "RMF_OSCAL_POAM_Spec_82001A_v2--ac546852ef6e83d1.json"
  },
  {
    "file_name": "SAOC-01_Radome_Mech_Interface_RevC.pdf",
    "title": "Airframe-to-Radome Mechanical, Structural & Environmental Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-06-18",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL A002",
      "CDRL A003",
      "CDRL A007",
      "CDRL B001"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-1530D",
      "MIL-STD-464D",
      "MIL-HDBK-516C",
      "MIL-STD-461G",
      "STEP AP242"
    ],
    "tech_stack": [
      "Cameo Systems Modeler",
      "Siemens NX",
      "Ansys Twin Builder",
      "FAB-T"
    ],
    "doc_topics": [
      "Radome Mechanical Interface",
      "Structural Hardpoints",
      "Thermal Management",
      "Electromagnetic Environmental Effects"
    ],
    "bluf": "This Interface Control Document defines the mechanical hardpoints, 18,400 lbf aerodynamic load limits, 42 kW PAO liquid cooling interfaces, and EMP/lightning bonding between the SAOC airframe and dorsal radome for the Scale effort under Contract FA8625-26-C-0042. It establishes interface verification requirements across CDRLs A002, A003, A007, and B001 in compliance with MIL-STD-001, MIL-STD-1530D, MIL-STD-464D, MIL-HDBK-516C, and MIL-STD-461G.",
    "key_points": [
      "Defines mechanical hardpoints, 24 titanium shear fittings, and 18,400 lbf aerodynamic load limits",
      "Establishes physical and thermal boundaries for a 42 kW PAO liquid cooling loop",
      "Governs interface verification and traceability for CDRLs A002, A003, A007, and B001",
      "Mandates formal Configuration Control Board approval signed by Col Marcus Duncan for interface modifications"
    ],
    "enrichment_id": "a0411649e05e47eb60d1cfab02abd481116315591679ac86b298c365a021187d",
    "source_sha256": "652c0f9e15bb698c199be3a006fafc849603068f9aedc144830abadf4adf94dd",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-01_Radome_Mech_Interface_RevC--840407180903b922.json"
  },
  {
    "file_name": "SAOC-02_OMS_Cloud_Bridge_v4_approved.pdf",
    "title": "Open Mission Systems (OMS) Avionics Data Bus & Tactical Cloud Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-06-26",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT"
    ],
    "cdrl_numbers": [
      "CDRL A004",
      "CDRL A005",
      "CDRL B003",
      "CDRL B004"
    ],
    "doc_references": [
      "MIL-STD-001",
      "SAE AS6531",
      "MIL-STD-1553B",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "DI-IPSC-81442A",
      "DI-IPSC-81433A",
      "MIL-STD-6016"
    ],
    "tech_stack": [
      "VxWorks 653 RTOS",
      "ARINC 664 Part 7",
      "Radiant Mercury",
      "KG-175D Encryptor",
      "Red Hat OpenShift",
      "PostgreSQL",
      "Donovan AI",
      "Link-16"
    ],
    "doc_topics": [
      "Open Mission Systems",
      "Avionics Data Bus",
      "Tactical Cloud Architecture",
      "Interface Control Document"
    ],
    "bluf": "This Interface Control Document defines deterministic AFDX protocols, cross-domain routing, and Type-1 encryption bridging the Air Vehicle OMS avionics core to the Mission Systems tactical cloud under contracts FA8625-26-C-0042 and FA8625-25-D-0019. It establishes authoritative interface verification baselines for CDRL A004, CDRL A005, CDRL B003, and CDRL B004 in compliance with MIL-STD-001 and SAE AS6531.",
    "key_points": [
      "Enforces <5.0 ms AFDX latency",
      "Maps 4 end-to-end interfaces (IF-OMS-101 to 104)",
      "Bridges Air Vehicle OMS to Mission Systems cloud",
      "Governs interface verification for CDRL A004, CDRL A005, CDRL B003, and CDRL B004"
    ],
    "enrichment_id": "b44044803d63fb8d3d1d3979b4a79c50440a3bd0776b9fc658f04f8bca8d104e",
    "source_sha256": "2a11984ac99a9c6435ad59325a0246a1c92f8f36338069a977738f2c652a3582",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-02_OMS_Cloud_Bridge_v4_approved--46687731868cfbd3.json"
  },
  {
    "file_name": "SAOC-03_EW_RF_Blanking_Baseline.pdf",
    "title": "Electronic Warfare (EW) & Defensive Avionics Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Maj Elena Rostova",
    "document_date": "2026-08-14",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL A008",
      "CDRL A009",
      "CDRL A011"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-461G",
      "MIL-STD-464D",
      "SAE AS6531"
    ],
    "tech_stack": [
      "AN/ALQ-257 Viper Shield",
      "ARINC 664 Part 7",
      "Cosign",
      "FAB-T",
      "Missile Warning System (MWS)",
      "VxWorks 653 RTOS"
    ],
    "doc_topics": [
      "Electronic Warfare",
      "Defensive Avionics",
      "RF Blanking",
      "Interface Architecture"
    ],
    "bluf": "This Interface Control Document defines the authoritative physical, electrical, logical, and data-schema interfaces linking the AN/ALQ-257 electronic warfare suite to the OMS avionics core for the Scale effort under Contract FA8625-26-C-0042. It governs deliverable CDRLs A008, A009, and A011 in compliance with MIL-STD-001, MIL-STD-461G, MIL-STD-464D, and SAE AS6531.",
    "key_points": [
      "Enforces <50 ns RF blanking jitter",
      "Secures EW threat library loading with Cosign",
      "Governs CDRL A008, A009, and A011 verification across Air Vehicle and Mission Systems IPTs",
      "Requires formal CCB approval from Maj Elena Rostova for any interface modifications"
    ],
    "enrichment_id": "b00d2da8bfcad99de414a31ba11642e529fa8ff5666fd98c179e778bb48b76d7",
    "source_sha256": "7b134bbc454daded56f24ae7370cfc008a9b5525c27f980346ad8b58370b568e",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-03_EW_RF_Blanking_Baseline--61f8b59edb04cab0.json"
  },
  {
    "file_name": "SAOC-04_SGP_Windchill_Donovan_v5.pdf",
    "title": "SGP Enterprise Data Library, Windchill PLM & Donovan AI Integration Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-09-10",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team"
    ],
    "cdrl_numbers": [
      "CDRL D001",
      "CDRL D002",
      "CDRL C003"
    ],
    "doc_references": [
      "MIL-STD-001",
      "EIA-649C",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "SGP Knowledge Base",
      "Donovan AI",
      "Windchill PLM",
      "Oracle Primavera P6",
      "PostgreSQL",
      "Reducto"
    ],
    "doc_topics": [
      "Interface Control Document",
      "Data Integration",
      "Metadata Schema",
      "Configuration Management"
    ],
    "bluf": "This Interface Control Document defines the ingestion pipelines, data schemas, and hybrid retrieval interfaces integrating Windchill PLM with SGP Knowledge Base and Donovan AI across the Scale and Aegis-Net contracts. It governs deliverable verification for CDRLs D001, D002, and C003 under MIL-STD-001, EIA-649C, DoDI 8510.01, and NIST SP 800-53 Rev 5 standards.",
    "key_points": [
      "Defines 15-column PostgreSQL enrichment schema and hybrid SQL+vector retrieval pipelines.",
      "Connects Windchill PLM, Oracle Primavera P6, and Reducto to SGP Knowledge Base and Donovan AI.",
      "Governs deliverable verification for CDRL D001, CDRL D002, and CDRL C003.",
      "Mandates Configuration Control Board approval signed by Col Marcus Duncan for interface changes."
    ],
    "enrichment_id": "61f9951274372f29cb5895d5aafebab2ad191dfedf27d5372e246bb3556fa4db",
    "source_sha256": "c846c66c7bbc5395db5a43ef629716ab76e0abb35b1df83afd344e19ffdcf1bd",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-04_SGP_Windchill_Donovan_v5--fb96f457c4ee71c5.json"
  },
  {
    "file_name": "SAOC-05_PTW_TrailingWire_RevA.pdf",
    "title": "NC3 Protected Tactical Waveform (PTW) & LF/VLF Trailing Antenna Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Lt Col Sarah Jenkins",
    "document_date": "2026-10-22",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL B001",
      "CDRL B007",
      "CDRL B009"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-188-165A",
      "MIL-STD-464D",
      "SAE AS6531"
    ],
    "tech_stack": [
      "ARINC 664 Part 7",
      "FAB-T",
      "High-Power Transmit Set (HPTS)",
      "KG-175D Encryptor",
      "Protected Tactical Waveform (PTW)"
    ],
    "doc_topics": [
      "Interface Control Document",
      "NC3 Communications",
      "Protected Tactical Waveform",
      "Trailing Wire Antenna",
      "Cryptographic Isolation"
    ],
    "bluf": "This Interface Control Document defines the baseband modem interfaces, red/black cryptographic isolation, and dual reel interlocks linking PTW SATCOM and LF/VLF trailing-wire antenna systems to the OMS avionics core for the Scale effort under contract FA8625-26-C-0042. Interface verification and governance are executed across CDRLs B001, B007, and B009 in compliance with MIL-STD-001, MIL-STD-188-165A, MIL-STD-464D, and SAE AS6531.",
    "key_points": [
      "Establishes physical, electrical, and logical interface baselines for PTW SATCOM and LF/VLF trailing-wire antenna integration.",
      "Enforces red/black crypto isolation and airspeed/altitude dual reel interlocks across the OMS avionics core.",
      "Governs interface verification under CDRL B001, CDRL B007, and CDRL B009 across Mission Systems IPT and Air Vehicle IPT.",
      "Mandates strict compliance with MIL-STD-001, MIL-STD-188-165A, MIL-STD-464D, and SAE AS6531."
    ],
    "enrichment_id": "2923e49517f113bc824ead23578fdfd54381b3c4d400a1f5f12857d3c9b82147",
    "source_sha256": "56303a06340d245f253d881422b422bbce7ff10733348225d9aa3814bd5adb5f",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-05_PTW_TrailingWire_RevA--2a3eba57a1e2056d.json"
  },
  {
    "file_name": "SAOC-06_ZT_Mesh_AI_Inference_v2.pdf",
    "title": "Zero-Trust Tactical Cloud Service Mesh, Identity & Airborne AI Inference Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-25-D-0019 (Aegis-Net)",
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Capt Liam O'Connor",
    "document_date": "2026-10-29",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Battle Management C2 Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team"
    ],
    "cdrl_numbers": [
      "CDRL B005",
      "CDRL B008",
      "CDRL B010"
    ],
    "doc_references": [
      "DoDI 8510.01",
      "MIL-STD-001",
      "NIST SP 800-207",
      "NIST SP 800-53 Rev 5"
    ],
    "tech_stack": [
      "Donovan AI",
      "HashiCorp Vault",
      "Istio Service Mesh",
      "Keycloak",
      "PostgreSQL",
      "Red Hat OpenShift",
      "SGP Knowledge Base"
    ],
    "doc_topics": [
      "Airborne AI Inference",
      "Cybersecurity",
      "Identity Management",
      "Service Mesh",
      "Zero Trust Architecture"
    ],
    "bluf": "This Interface Control Document (ICD-SAOC-06) defines the zero-trust tactical cloud service mesh, identity architecture, and airborne AI inference interface standards across the Aegis-Net and Scale contracts for the Mission Systems IPT. It governs verification artifacts under CDRL B005, CDRL B008, and CDRL B010 in compliance with NIST SP 800-207, NIST SP 800-53 Rev 5, and DoDI 8510.01.",
    "key_points": [
      "Baselines physical, electrical, logical, protocol, and data-schema definitions under ICD-SAOC-06",
      "Enforces mutual-TLS service mesh routing, Keycloak OIDC token exchange, and HashiCorp Vault HSM key injection across Red Hat OpenShift",
      "Defines air-gapped Donovan AI API contracts and PostgreSQL integration",
      "Governs CDRL B005, CDRL B008, and CDRL B010 verification via Hardware-in-the-Loop bench integration"
    ],
    "enrichment_id": "69f01c189d22e89618e37583e813205159f8a2e46becb0788081ba5b1198f59b",
    "source_sha256": "d701df181643d366a9474d7929396b6a14021228e58e7801acf6ba84824a5d04",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-06_ZT_Mesh_AI_Inference_v2--86079ac9afa5d5ed.json"
  },
  {
    "file_name": "SAOC-07_APU_VFSG_LoadShed_Baseline.pdf",
    "title": "Auxiliary Power Unit (APU), VFSG Load-Shedding & PAO Liquid Cooling Interface Control Document",
    "doc_type": "Architecture/ICD",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Dr. Aris Thorne",
    "document_date": "2026-11-18",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Propulsion & Power Team",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > NC3 Communications Team"
    ],
    "cdrl_numbers": [
      "CDRL A006",
      "CDRL A007",
      "CDRL A015"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-704F",
      "MIL-HDBK-516C"
    ],
    "tech_stack": [
      "Variable Frequency Starter Generators (VFSG)",
      "PAO Liquid Cooling",
      "MATLAB/Simulink",
      "ARINC 664 Part 7"
    ],
    "doc_topics": [
      "Power Distribution",
      "Thermal Management",
      "Interface Control Document",
      "Load Shedding",
      "NC3 Mission Systems"
    ],
    "bluf": "This interface control document defines electrical bus-tie load-shedding priorities, digital generator control messaging, and liquid cooling manifold flow rates across the Air Vehicle and Mission Systems IPTs under Contract FA8625-26-C-0042 (Scale). It governs the interface verification and compliance requirements for CDRL A006, CDRL A007, and CDRL A015 pursuant to MIL-STD-704F, MIL-STD-001, and MIL-HDBK-516C.",
    "key_points": [
      "Defines 270V DC / 115V AC bus-tie load-shedding priorities and PAO coolant manifold flow rates across airframe and mission racks.",
      "Protects NC3 and flight-critical electrical loads during variable frequency starter generator trip events.",
      "Mandates formal Configuration Control Board (CCB) approval signed by Dr. Aris Thorne prior to any baseline interface modifications.",
      "Traces interface verification across CDRL A006, CDRL A007, and CDRL A015 under MIL-STD-704F standards."
    ],
    "enrichment_id": "c5c12af17f09da8ad164e5963f5655e1b912eb77953297b6f36b6c9f71cefd8a",
    "source_sha256": "9fd42524ee025ca9e6c458daf4b25776e81ff2562e6f9534e6878c28aedc76ed",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC-07_APU_VFSG_LoadShed_Baseline--685a09e9f2d9e554.json"
  },
  {
    "file_name": "SAOC_AV_Radome_Mod_v2_FINAL.pdf",
    "title": "Performance Work Statement (PWS) — Air Vehicle Structural Modification & Digital Twin Integration",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI//SP-CTI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-02-14",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Airframe & Structures Team"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL A002",
      "CDRL A003"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-STD-1530D",
      "ICD-SAOC-01",
      "DI-MGMT-81466A"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Cameo Systems Modeler",
      "Ansys Twin Builder",
      "STEP AP242"
    ],
    "doc_topics": [
      "Airframe Structures",
      "Digital Twin",
      "Systems Engineering",
      "Configuration Management"
    ],
    "bluf": "This Performance Work Statement defines structural radome modification and Digital Twin delivery requirements for the SAOC Airframe & Structures Team under contract FA8625-26-C-0042 (Scale). It mandates compliance with MIL-STD-001, MIL-STD-1530D, and ICD-SAOC-01 for deliverables CDRL A001, CDRL A002, and CDRL A003.",
    "key_points": [
      "Defines structural OML radome modification and Digital Twin delivery requirements under FA8625-26-C-0042 (Scale)",
      "Mandates delivery and submittal governance for CDRL A001, CDRL A002, and CDRL A003",
      "Enforces compliance with MIL-STD-001, MIL-STD-1530D, ICD-SAOC-01, and DI-MGMT-81466A",
      "Requires engineering baseline synchronization across Windchill PLM, Cameo Systems Modeler, and Ansys Twin Builder"
    ],
    "enrichment_id": "017607e1fe8bb3fc484cbfa5c5006a5cab2e307ecb329185de5b21ca94380546",
    "source_sha256": "436436f856de71aff401986df6c9f23e684135e4d1bcd4cee122f94234158ab3",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC_AV_Radome_Mod_v2_FINAL--06ec91e246ffcd02.json"
  },
  {
    "file_name": "SAOC_PMO_Nov2026_Integrated_Rpt_FINAL.pdf",
    "title": "SAOC PMO Integrated Program Monthly Status Report — November 2026 Baseline & IV&V Readiness",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-11-27",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT",
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT"
    ],
    "cdrl_numbers": [
      "CDRL A016",
      "CDRL B007",
      "CDRL B009",
      "CDRL C007",
      "CDRL D005"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "ICD-SAOC-04",
      "ICD-SAOC-05",
      "ICD-SAOC-06",
      "ICD-SAOC-07",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "Donovan AI",
      "Oracle Primavera P6",
      "PostgreSQL",
      "Reducto",
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Earned Value Management",
      "Interface Control Documents",
      "IV&V Readiness",
      "Monthly Status Report",
      "Program Control"
    ],
    "bluf": "This monthly status report summarizes integrated program execution, EVM cost and schedule metrics, and technical performance across four SAOC IPTs under the Scale and Aegis-Net contracts. It confirms completion of the 60-document Data Library IV&V evaluation under CDRL D005 and baselines ICD-SAOC-05 through ICD-SAOC-07 alongside deliverable tracking for CDRLs A016, B007, B009, and C007.",
    "key_points": [
      "Enterprise achieved cumulative CPI 1.03 and SPI 1.01 across Scale and Aegis-Net contracts",
      "Completed 60-document Data Library IV&V evaluation under CDRL D005",
      "Baselines ICD-SAOC-05 through ICD-SAOC-07 and governs deliverable status for CDRLs A016, B007, B009, C007, and D005",
      "Zero unmitigated critical-path schedule blockers remain open at period close"
    ],
    "enrichment_id": "0a260fd87117b29ab13ef9f5ea72a9a9a34559db7ee93a703535319fd13ad994",
    "source_sha256": "69ce6c5328213d35f6a904182d1ed139ee31ef70f47789d232c29c7a310829b4",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SAOC_PMO_Nov2026_Integrated_Rpt_FINAL--f5728a82527518b8.json"
  },
  {
    "file_name": "Scale_AegisNet_June2026_Update_FINAL.pdf",
    "title": "Scale & Aegis-Net Monthly Status Report — Sustainment, Simulators & Data Governance",
    "doc_type": "MSR",
    "doc_category": "Program Status",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)",
      "FA8625-25-D-0019 (Aegis-Net)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-07-03",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team",
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT"
    ],
    "cdrl_numbers": [
      "CDRL C001",
      "CDRL C002",
      "CDRL D002"
    ],
    "doc_references": [
      "MIL-STD-001",
      "MIL-PRF-29612B",
      "DI-SESS-81521B",
      "EIA-649C"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Unreal Engine 5",
      "Level-D Full-Flight Simulator"
    ],
    "doc_topics": [
      "Sustainment & Training",
      "Simulators & Digital Twin",
      "Data Governance",
      "Earned Value Management"
    ],
    "bluf": "This Monthly Program Status Report details technical progress, simulation maturation, and Earned Value Management for the Ground Support & Training and Contracts & Data Management IPTs under contracts FA8625-26-C-0042 and FA8625-25-D-0019. Key accomplishments include 100% closure of FCA action items, flight dynamics validation, and tracking of deliverables CDRL C001, CDRL C002, and CDRL D002 in accordance with MIL-STD-001, MIL-PRF-29612B, DI-SESS-81521B, and EIA-649C.",
    "key_points": [
      "Closed 100% of FCA action items under CDRL D002",
      "Validated simulator flight dynamics using Unreal Engine 5 and Level-D Full-Flight Simulator",
      "Standardized metadata rules in Windchill PLM and SGP Knowledge Base for deterministic data queries",
      "Tracks CDRL C001, CDRL C002, and CDRL D002 with zero unmitigated critical-path schedule blockers"
    ],
    "enrichment_id": "0d61b7616f6ca0c03dc25df3c9d1277c589892d824ae4e52379e354d0913c158",
    "source_sha256": "c524c9b95a1bbff2b3ba503950aa45a1216939746dfbbf14733b29ab2f9024fa",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Scale_AegisNet_June2026_Update_FINAL--fcc8602b8925b286.json"
  },
  {
    "file_name": "Scale_CM_Governance_Baseline_0527.pdf",
    "title": "Performance Work Statement (PWS) — Enterprise Configuration Management & CDRL Governance",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Col Marcus Duncan",
    "document_date": "2026-05-27",
    "org_hierarchy": [
      "SAOC PMO > Program Control & Acquisition Branch > Contracts & Data Management IPT > CDRL & Configuration Mgmt Team"
    ],
    "cdrl_numbers": [
      "CDRL A001",
      "CDRL D001",
      "CDRL D002"
    ],
    "doc_references": [
      "DI-MGMT-81466A",
      "EIA-649C",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "SGP Knowledge Base",
      "Windchill PLM"
    ],
    "doc_topics": [
      "CDRL Governance",
      "Configuration Management",
      "Data Item Descriptions",
      "Engineering Change Proposals"
    ],
    "bluf": "This Performance Work Statement defines requirements for enterprise configuration management, FCA/PCA auditing, and CDRL tracking under the Scale contract (FA8625-26-C-0042) for the Contracts & Data Management IPT. It mandates deliverables for CDRL D001, CDRL D002, and CDRL A001 compliant with MIL-STD-001, EIA-649C, and DI-MGMT-81466A while linking Windchill PLM to the SGP Knowledge Base.",
    "key_points": [
      "Establishes enterprise configuration management, FCA/PCA auditing, and master CDRL tracking across the Scale contract",
      "Directly links Windchill PLM engineering change baselines with SGP Knowledge Base metadata records",
      "Mandates formal ECP submissions to Col Marcus Duncan for Configuration Control Board adjudication prior to baseline changes",
      "Governs delivery of CDRL D001, CDRL D002, and CDRL A001 in accordance with MIL-STD-001, EIA-649C, and DI-MGMT-81466A"
    ],
    "enrichment_id": "bf27e1c40493a866bff284dce0119e9ad249aaa2d0b5373b2002e61580295493",
    "source_sha256": "2334e573c07ac296ba254429ee9db589941baaa901e69459143e9eefae12a257",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Scale_CM_Governance_Baseline_0527--aa056838a499e52d.json"
  },
  {
    "file_name": "Sim_Concurrency_Spec_81521B_FINAL.pdf",
    "title": "Training System Support & Simulator Concurrency Data Specification",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "UNCLASSIFIED",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-05-04",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team"
    ],
    "cdrl_numbers": [
      "CDRL C001",
      "CDRL C002",
      "CDRL C005"
    ],
    "doc_references": [
      "DI-SESS-81521B",
      "MIL-STD-001",
      "MIL-PRF-29612B",
      "ICD-SAOC-01"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "Unreal Engine 5",
      "Level-D Full-Flight Simulator",
      "HLA/DIS"
    ],
    "doc_topics": [
      "Flight Simulation",
      "Digital Twin",
      "Configuration Management",
      "Training Systems"
    ],
    "bluf": "This Data Item Description defines the required schema and technical content to standardize concurrency tracking between aircraft engineering changes and flight/VR simulators under Contract FA8625-26-C-0042 for the Ground Support & Training IPT. Submissions govern CDRL C001, CDRL C002, and CDRL C005 and must adhere to MIL-STD-001, MIL-PRF-29612B, and ICD-SAOC-01 baselines.",
    "key_points": [
      "Governs CDRL C001, CDRL C002, and CDRL C005 deliverable submissions",
      "Mandates bi-directional linking between Windchill PLM ECNs and simulator builds",
      "Tailors DID DI-SESS-81521B under Contract FA8625-26-C-0042 (Scale)",
      "Enforces compliance with MIL-STD-001, MIL-PRF-29612B, and ICD-SAOC-01"
    ],
    "enrichment_id": "44d69907fcb620422a6fdadc0f8f178daba84c18f42f3a2196c1c744444a448b",
    "source_sha256": "c9a4c28290ee162b2c744001165adc7c309ff4dee7450b3d873c54157c5eb306",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "Sim_Concurrency_Spec_81521B_FINAL--7284a8e5b6945aca.json"
  },
  {
    "file_name": "SVD_DevSecOps_Manifest_OConnor_0205.pdf",
    "title": "Software Version Description (SVD) & DevSecOps Artifact Manifest",
    "doc_type": "DID",
    "doc_category": "Technical Spec",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Capt Liam O'Connor",
    "document_date": "2026-02-05",
    "org_hierarchy": [
      "SAOC PMO > Engineering & Integration Branch > Mission Systems IPT > Cyber & Crypto Team",
      "SAOC PMO > Engineering & Integration Branch > Air Vehicle IPT > Flight Controls & Avionics Team"
    ],
    "cdrl_numbers": [
      "CDRL A005",
      "CDRL B003"
    ],
    "doc_references": [
      "MIL-STD-001",
      "SAE AS6531",
      "DoDI 8510.01",
      "NIST SP 800-53 Rev 5",
      "ICD-SAOC-02"
    ],
    "tech_stack": [
      "Windchill PLM",
      "SGP Knowledge Base",
      "GitLab",
      "Iron Bank",
      "Cosign",
      "CycloneDX SBOM",
      "Anchore Grype",
      "VxWorks 653 RTOS",
      "Red Hat OpenShift"
    ],
    "doc_topics": [
      "DevSecOps",
      "Software Bill of Materials",
      "Software Configuration Management",
      "Cybersecurity"
    ],
    "bluf": "This Data Item Description defines mandatory content, formatting, and schema requirements for software release manifests, cryptographic signing, and SBOM data packages under Contract FA8625-26-C-0042. It governs the preparation and delivery of CDRL A005 and CDRL B003 in compliance with MIL-STD-001, SAE AS6531, DoDI 8510.01, and NIST SP 800-53 Rev 5.",
    "key_points": [
      "Governs CDRL A005 and CDRL B003 deliverables under Contract FA8625-26-C-0042",
      "Mandates Cosign cryptographic signing and CycloneDX SBOM artifact generation",
      "Requires native toolset baselines and exports from GitLab, Iron Bank, Anchore Grype, VxWorks 653 RTOS, and Red Hat OpenShift",
      "Supports baseline compliance verification, FCA/PCA audits, and data ingestion into Windchill PLM and the SGP Knowledge Base"
    ],
    "enrichment_id": "1bea4690e2594904cc7dcb696a6c6631fc3744cdda5ec47c1743c7aa17990532",
    "source_sha256": "bc08006009fd60f43e6545a6be9670dd274513c5ade5ac721a647ce4c67143cb",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "SVD_DevSecOps_Manifest_OConnor_0205--3b62f4fcc17ad6a9.json"
  },
  {
    "file_name": "VR_Maintainer_Trainer_Scope_100226.pdf",
    "title": "Statement of Work (SOW) — Virtual Reality (VR) Rear-Cabin Maintainer & Crypto-Load Trainer",
    "doc_type": "PWS/SOW",
    "doc_category": "Contractual",
    "contract_number": [
      "FA8625-26-C-0042 (Scale)"
    ],
    "security_marking": "CUI",
    "primary_author": "Patricia Morales (GS-15)",
    "document_date": "2026-10-02",
    "org_hierarchy": [
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Depot Maintenance Team",
      "SAOC PMO > Sustainment & Logistics Branch > Ground Support & Training IPT > Simulators & Digital Twin Team"
    ],
    "cdrl_numbers": [
      "CDRL C002",
      "CDRL C005"
    ],
    "doc_references": [
      "DI-SESS-81521B",
      "MIL-PRF-29612B",
      "MIL-STD-001"
    ],
    "tech_stack": [
      "KG-175D Encryptor",
      "SGP Knowledge Base",
      "Unreal Engine 5",
      "Windchill PLM"
    ],
    "doc_topics": [
      "Virtual Reality Training",
      "Maintenance Simulation",
      "Crypto Load Procedures",
      "Ground Support & Training"
    ],
    "bluf": "This Statement of Work tasks the contractor with engineering and verifying four Virtual Reality rear-cabin maintainer and crypto-load trainers under Contract FA8625-26-C-0042 (Scale) for the Ground Support & Training IPT. The effort governs delivery of CDRL C002 and CDRL C005 in compliance with MIL-STD-001, MIL-PRF-29612B, and DI-SESS-81521B.",
    "key_points": [
      "Tasks contractor with building four Virtual Reality (VR) maintenance trainers for LRU swap and KG-175D crypto-load procedures",
      "Governs deliverable submissions for CDRL C002 and CDRL C005 under MIL-STD-001 and MIL-PRF-29612B",
      "Mandates integration with Unreal Engine 5, HLA/DIS, and Windchill PLM repositories",
      "Designates Patricia Morales (GS-15) as the technical acceptance authority for all deliverables"
    ],
    "enrichment_id": "171c008e3f7f3fc508b80d101e2e887febb1b0e576a8807a4d04918c7e00ca71",
    "source_sha256": "3f5cdc9d6defe3bbf28f63a803a6853ea3b69d087266aed4491e06ea37b203f9",
    "model": "gemini/gemini-3.7-flash",
    "profile": "saoc",
    "schema_version": "artifact_enrichment_v3",
    "source_json_file": "VR_Maintainer_Trainer_Scope_100226--f685d77ecd0c6563.json"
  }
];