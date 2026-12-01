# CarbonTensor Domain Glossary

CarbonTensor is a digital Measurement, Reporting, and Verification (MRV) and climate finance platform for smallholder rice cultivation using Alternate Wetting and Drying (AWD) in Nigeria.

## Language

**Alternate Wetting and Drying (AWD)**:
An irrigation schedule for rice paddies where standing water is allowed to drain naturally to `-15 cm` below the soil surface before re-flooding to `+5 cm`, suppressing anaerobic methane formation without reducing crop yield.
_Avoid_: Dry rice farming, intermittent flooding

**Cooperative**:
An aggregated union of smallholder rice growers (such as Kebbi Green Rice Growers Cooperative Union) that pools individual parcels to reach registry audit scale and receives the 15% development commission.
_Avoid_: Tenant, organization, project

**Smallholder Farmer**:
An individual rice producer cultivating a 1–2 hectare **Plot** within a **Cooperative**, receiving drainage alerts via SMS/USSD and 70% of verified carbon proceeds.
_Avoid_: User, client, customer

**Plot**:
A single GPS-bounded rice paddy parcel enrolled in a **Cooperative** with a declared rice variety, hectare area, and assigned water-level sensor.
_Avoid_: Farm, field, asset

**Pani Pipe**:
A perforated field observation tube sunk into a **Plot** to measure water table depth relative to the soil surface (`0 cm`), either manually or via an in-situ piezometer.
_Avoid_: Meter, gauge

**Observation**:
A timestamped water-table measurement (`water_level` in cm) recorded on a **Plot** during a **Cultivation Cycle**, validated against physical pipe bounds before counting toward avoided methane.
_Avoid_: Telemetry event, ping, log

**Cultivation Cycle**:
A single seasonal planting-to-harvest window on a **Plot** during which **Observations** are evaluated for AWD compliance.
_Avoid_: Season, epoch, sprint

**Sentinel-1 SAR Cross-Check**:
An independent satellite Synthetic Aperture Radar backscatter pass used as a sample check (`WET` vs `DRY` surface state) against in-situ **Observations** to catch continuous flooding or sensor anomalies.
_Avoid_: Satellite proof, optical photo

**Anomaly**:
A flagged **Observation** or **Plot** condition—either continuous submersion beyond 21 days, an out-of-bounds physical sensor reading (`< -40 cm`), or a **Sentinel-1 SAR Cross-Check** disagreement—requiring **Verifier** review before payout.
_Avoid_: Error, bug, incident

**Verifier**:
An accredited independent Validation and Verification Body (VVB) auditor (`staff` role) who investigates **Anomalies**, reconciles **Sentinel-1 SAR Cross-Checks**, and exports the **MRV Evidence Dossier**.
_Avoid_: Admin, reviewer, moderator

**MRV Evidence Dossier**:
A tamper-evident SHA-256-hashed compilation of **Plot** boundaries, **Observations**, and **Sentinel-1 SAR Cross-Checks** prepared for external carbon registry audit under UNFCCC AMS-III.H / Verra VM0042.
_Avoid_: Certificate, carbon credit, token

**Avoided Methane Estimate (`tCO₂e (est.)`)**:
Modeled metric tonnes of carbon dioxide equivalent avoided through verified AWD aeration episodes prior to formal third-party registry certification.
_Avoid_: Carbon credits, verified offsets, tokens

**Dividend Disbursement**:
A simulated 70/15/15 split settlement via **Access Bank Sandbox (Simulated)** allocating 70% to **Smallholder Farmers**, 15% to the **Cooperative** development fund, and 15% to MRV platform operations.
_Avoid_: Payout wire, crypto payout, fiat settlement
