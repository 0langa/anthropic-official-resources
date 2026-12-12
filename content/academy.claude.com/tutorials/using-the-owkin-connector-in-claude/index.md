# Using the Owkin Connector in Claude

Set up and use the Owkin integration with Claude to access Pathology Explorer, an Owkin AI agent that transforms H&E pathology slides into queryable insights for drug discovery and clinical research.

15 minClaude

[Open Claude](https://claude.ai/new)

![](https://academy.claude.com/assets/v1/thumbnail.light-nf3vvuq3.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-cid82a2y.png)

The Owkin connector powers Pathology Explorer, an Owkin AI agent that transforms H&E pathology slides into queryable insights for drug discovery and development and clinical research. This article explains how to set up and use the Owkin integration with Claude to accelerate pathology-driven research.

The Owkin integration relies upon Claude's ability to [use remote connectors(opens in new tab)](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities).

## **What this integration provides**[](https://academy.claude.com/tutorials/using-the-owkin-connector-in-claude)

Owkin builds AI agents for biology to accelerate drug discovery, de-risk and accelerate clinical trials. The Owkin connector gives Claude access to Pathology Explorer, an Owkin agent that transforms H&E slides from the TCGA database into granular, queryable insights. Researchers can use it to automatically detect cell types from pathology images, spatially analyze tumor micro-environments, and validate hypotheses through cohort-level survival analysis, accelerating and de-risking drug discovery and development.

The Pathology Explorer offers a range of capabilities, allowing Claude to analyze histopathological slides. Below is an extended description of the slide-level features provided by the model.

**Count and density features**

For each cell type (lymphocytes, neutrophils, plasmocytes, fibroblasts, eosinophils, cancer cell), the model provides:

- `count_{cell_type}`: The total number of cells of the specified type detected in the slide.
- `global_density_{cell_type}`: The density of the specified cell type per unit area of the tissue.

**Morphological features of the nucleus**

For each cell type, the model provides:

- `mean_area_{cell_type}`: The average area of the nuclei of the specified cell type in the slides.
- `mean_circularity_{cell_type}`: The average circularity of the nuclei of the specified cell type in the slides.
- `mean_perimeter_{cell_type}`: The average perimeter of the nuclei of the specified cell type in the slides.

**Spatial organization features**

For three types of regions (tumor, tumor core, and stroma in tumor core), the model provides for each cell type:

- `density_{cell_type}_in_{region}`: The density of the specified cell type within the specified region.

For each region, the model also provides:

- `area_{region}`: The area of the specified region in the slide.

In addition, for a selection of biologically relevant cell-cell interactions, the model provides:

- `average_co_occurrence_{cell_type}_{cell_type2}_rad_20.0um`: The average co-occurrence of the two specified cell types nuclei within a radius of 20 micrometers.

The model also computes the `tils_diffusivity`, a metric for quantifying the tumor-infiltrating lymphocytes diffusivity for the slide.

**Available cohorts from the dataset**

The features are available on the following TCGA cohorts:

- TCGA\_ACC
- TCGA\_BLCA
- TCGA\_BRCA
- TCGA\_CESC
- TCGA\_CHOL
- TCGA\_COAD
- TCGA\_DLBC
- TCGA\_ESCA
- TCGA\_HNSC
- TCGA\_KICH
- TCGA\_KIRC
- TCGA\_KIRP
- TCGA\_LIHC
- TCGA\_LUAD
- TCGA\_LUSC
- TCGA\_MESO
- TCGA\_OV
- TCGA\_PAAD
- TCGA\_PRAD
- TCGA\_READ
- TCGA\_SARC
- TCGA\_STAD
- TCGA\_THCA
- TCGA\_THYM
- TCGA\_UCEC
- TCGA\_UCS

## **Who should use the Owkin integration**[](https://academy.claude.com/tutorials/using-the-owkin-connector-in-claude)

Pharma researchers and healthcare providers (Research Use Only), for example:

- Translational and immuno-oncology researchers
- Novel drug discovery teams
- Drug development and biomarker discovery teams
- Digital pathology research groups
- Companion diagnostic development groups

## **Who can access the Owkin integration**[](https://academy.claude.com/tutorials/using-the-owkin-connector-in-claude)

Prerequisites to access the connector are:

- An account with access to the K Pro platform ([product page(opens in new tab)](https://www.owkin.com/k-os/k-pro), [signup page(opens in new tab)](https://k.owkin.com/auth/signin?next=%2Fchat))
- Access to Claude.ai or Claude Desktop

More details on accessing the integration can be found in [Owkin’s MCP Server Documentation(opens in new tab)](https://docs.owkin.com/connect-and-integrate/pathology-explorer-mcp-ai-powered-tissue-analysis).

## **Setting up the Owkin integration**[](https://academy.claude.com/tutorials/using-the-owkin-connector-in-claude)

**For Organization Owners (Team and Enterprise)**

1. Navigate to [Organization settings > Connectors(opens in new tab)](https://claude.ai/admin-settings/connectors)
2. Use the Add button to browse all available connectors, then find **Owkin** and add it for your team

**For Individual Claude Users**

1. Open [Owkin in the connectors directory(opens in new tab)](https://claude.ai/directory/owkin)
2. Connect it to Claude
3. Follow the instructions to enter your Owkin credentials to authenticate

Learn about [finding and connecting tools(opens in new tab)](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory) in Claude.

**For Claude Code Users**

1. Connect **Owkin** in Claude by following the steps above
2. Sign in to Claude Code with the same Claude account (run `/login` to switch accounts), then restart Claude Code
3. Run `/mcp` and check that the connector appears in the claude.ai section of the list (if it isn't shown, select **Show unused connectors** at the end of that section)

Learn about [using connectors from Claude in Claude Code(opens in new tab)](https://code.claude.com/docs/en/mcp).

Technical details of the Owkin integration can be found in [Owkin’s MCP Server Documentation(opens in new tab)](https://docs.owkin.com/connect-and-integrate/pathology-explorer-mcp-ai-powered-tissue-analysis).

## **Example use cases**[](https://academy.claude.com/tutorials/using-the-owkin-connector-in-claude)

**Refine patient stratification.** Identify patient subgroups that generalist models miss through granular profiling of 6 distinct cell types (including understudied populations like neutrophils and eosinophils). Leverage spatial organization analysis to characterize TME structures and phenotypes beyond simple counts.

Example prompt:

I'm looking for Lung Adenocarcinoma patients that might be resistant to immunotherapy. Are there cases with low immune infiltration in the TCGA cohort?



Open in Claude

**Visualize slides.** Build confidence in the model output by retrieving slide thumbnails directly within the chat interface.

Example prompt:

Find the slide the most enriched in eosinophils from cohort TCGA\_BRCA and plot it.



Open in Claude

**Assess prognostic value of H&E based markers.** Test clinical hypotheses by performing survival analysis on your cohorts, by splitting patients based on features such as specific cell densities or spatial scores.

Example prompt:

Is the density of plasmocytes associated with overall survival in bladder carcinoma?



Open in Claude

**Extract quantitative evidence for reproducibility.** Build trust in AI-generated insights by retrieving the underlying raw data for independent verification or downstream analysis.

Example prompt:

Export the breakdown of all cell types for patient TCGA-A2-A0YI-01Z-00-DX1.1CF2EC2D-C722-467F-8832-409B823E8D8F.svs in parquet format, so I can reproduce this analysis.



Open in Claude

**Understand Owkin’s Pathology Explorer capabilities and context.** Gain transparency into the model by querying its technical specifications directly. Learn about the supported cell types, the pan-cancer training dataset and more, to ensure the model is appropriate for your research question.

Example prompt:

Can you provide an overview of Owkin’s Pathology Explorer model and its capabilities?



Open in Claude

Was this helpful?

## Up next

- [![](https://academy.claude.com/assets/v1/thumbnail.light-ffzmjyg1.png)![](https://academy.claude.com/assets/v1/thumbnail.dark-jhucdf8t.png)

  Using the CMS Coverage Connector in Claude

  ·Tutorial·15 min

  ·Tutorial](https://academy.claude.com/tutorials/using-the-cms-coverage-connector-in-claude)[Start Using the CMS Coverage Connector in Claude](https://academy.claude.com/tutorials/using-the-cms-coverage-connector-in-claude)
