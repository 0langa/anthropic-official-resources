# Using the NPI Registry Connector in Claude

Set up and use the NPI Registry integration with Claude to validate, look up, and search US healthcare provider credentials in the CMS NPPES registry.

15 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-krwil577.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-eytrfahq.png)

The NPI Registry connector gives Claude access to the CMS National Plan and Provider Enumeration System (NPPES) to validate, look up, and search healthcare providers in the United States by their National Provider Identifier (NPI). This article explains how to set up and use the NPI Registry integration with Claude to search and verify US healthcare provider credentials.

An NPI record is not proof of a license. CMS warns that [issuing an NPI does not ensure or validate that a provider is licensed or credentialed(opens in new tab)](https://npiregistry.cms.hhs.gov/). The license numbers and states on a record are what the provider reported. To confirm that a license is active, check with the state licensing board.

The NPI Registry integration relies upon Claude's ability to [use remote connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities).

## What this integration provides[](https://academy.claude.com/tutorials/using-the-npi-registry-connector-in-claude)

The NPI Registry connector provides programmatic access to the Centers for Medicare & Medicaid Services (CMS) NPPES NPI Registry API v2.1. The National Provider Identifier (NPI) is a unique 10-digit identification number required under HIPAA for covered healthcare providers in the United States. This connector enables users to validate NPI numbers, retrieve comprehensive provider information, and search the registry containing millions of individual providers (NPI-1) and organizations (NPI-2) including physicians, nurses, therapists, hospitals, clinics, and pharmacies.

The connector provides three core tools:

- **npi\_validate** performs instant local validation of NPI format and Luhn check digit without making an API call
- **npi\_lookup** retrieves complete provider records by NPI number including credentials (MD, DO, RN, PA-C, etc.), primary specialty/taxonomy codes, state license numbers, practice addresses, phone numbers, and enumeration status
- **npi\_search** enables discovery of providers through flexible queries combining first/last name, organization name, location (city/state/ZIP), specialty/taxonomy descriptions, and supports wildcards and name alias expansion. The provider-side data accessed includes self-reported information from NPPES enrollment records such as legal business names, practice locations, NUCC healthcare provider taxonomy classifications, state licensing information, mailing addresses, and optional health information exchange endpoints.

## Who should use the NPI Registry integration[](https://academy.claude.com/tutorials/using-the-npi-registry-connector-in-claude)

- **Healthcare Administrators:** Verify provider credentials, validate billing information, and maintain accurate provider directories for insurance networks and health systems
- **Clinical Research Coordinators:** Validate US-based clinical trial investigators' credentials and verify their medical specialties and practice locations
- **Healthcare IT Developers:** Build provider lookup features, validate NPI numbers in EHR systems, and integrate provider verification into healthcare applications
- **Medical Affairs Teams:** Identify and locate key opinion leaders, build physician networks, and conduct competitive intelligence on provider affiliations
- **Compliance Officers:** Review the license numbers and states on a provider's record, validate NPIs for regulatory submissions, and audit provider enrollment data
- **Healthcare Recruiters:** Find providers by specialty and location, identify practice affiliations, and verify credentials during candidate screening
- **Health Services Researchers:** Analyze provider distribution patterns, study specialty availability by geographic region, and access provider taxonomy data

## Setting up the NPI Registry integration[](https://academy.claude.com/tutorials/using-the-npi-registry-connector-in-claude)

**For Organization Owners (Team and Enterprise)**

1. Navigate to [Organization settings > Connectors(opens in new tab)](https://claude.ai/admin-settings/connectors)
2. Use the Add button to browse all available connectors, then find **NPI Registry** and add it for your team

**For Individual Claude Users**

1. Open [NPI Registry in the connectors directory(opens in new tab)](https://claude.ai/directory/npi-registry)
2. Connect it to Claude

Learn about [finding and connecting tools(opens in new tab)](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory) in Claude.

**For Claude Code Users**

1. Command: `/plugin marketplace add anthropics/healthcare`
2. Command: `/plugin install healthcare@healthcare`
3. Restart Claude Code
4. Verify that the NPI Registry server is connected with /mcp

## Example use cases[](https://academy.claude.com/tutorials/using-the-npi-registry-connector-in-claude)

**Provider Credential Verification**

- Validate the credentials, specialty, and practice location of a healthcare provider before onboarding, contracting, or referral.
- Sample Prompts:

Validate NPI 1043248818 and show me their credentials and specialty



Open in Claude

Look up the provider with NPI 1679576722 and show me the license numbers and states on their record



Open in Claude

Check if NPI 1234567893 is valid and what type of provider it belongs to



Open in Claude

**Provider Discovery by Specialty and Location**

- Find healthcare providers in specific geographic areas by their medical specialty to build networks, identify referral partners, or analyze provider availability.
- Sample Prompts:

Find all cardiologists practicing in Boston, Massachusetts



Open in Claude

Search for nurse practitioners in ZIP code 90210



Open in Claude

Show me orthopedic surgeons in California with their practice addresses



Open in Claude

Find all general acute care hospitals in New York



Open in Claude

**Clinical Trial Investigator Verification**

- Verify that clinical trial investigators are legitimate US healthcare providers with appropriate credentials and active status.
- Sample Prompts:

I have a clinical trial investigator named Dr. Sarah Johnson in Minnesota. Can you find her NPI and verify her credentials?



Open in Claude

Find the NPI record for principal investigator John Smith, MD, an oncologist in Texas, and show me the specialty, license number, and license state it lists



Open in Claude

Find the NPI and specialty for Dr. Robert Chen who lists Mayo Clinic as his affiliation



Open in Claude

Was this helpful?

## Up next

- [![](https://academy.claude.com/assets/v1/thumbnail.light-oo54igq8.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-dj768tsz.png)

  Teach Claude your way of working using skills

  ·Tutorial·10 min

  ·Tutorial](https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills)[Start Teach Claude your way of working using skills](https://academy.claude.com/tutorials/teach-claude-your-way-of-working-using-skills)
