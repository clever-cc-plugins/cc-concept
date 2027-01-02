Generative Engine Optimization (GEO): Evidence, Platform Differences and Implications for an AI-Assisted SEO Toolkit

Research date: 2 January 2027
Research scope: Worldwide, multilingual, B2B, B2C and non-profit organizations
Primary evidence window: January 2026 to January 2027, supplemented by foundational research from 2023–2025.

Executive summary
Ten key findings

GEO is best understood as an extension of SEO, not a replacement. Google's December 2026 guidance explicitly treats optimization for generative AI search as SEO. However, measuring brand mentions, citations, recommendations and factual accuracy introduces requirements that conventional rank tracking does not address. Evidence: Confirmed, Google; supported conceptually across platforms.

AI search does not have one universal ranking algorithm. Google uses its Search index and ranking systems; ChatGPT distinguishes search crawling from model training; Microsoft provides its own AI citation reporting. Source selection also depends on the question and retrieval process. Evidence: Confirmed, platform documentation.

Traditional search visibility remains important, but organic position and AI citation are different outcomes. Retrieval systems can select passages from multiple searches, including searches that differ from the original user prompt. A page does not necessarily need to rank first for the exact prompt to be cited. Evidence: Confirmed for Google's retrieval architecture; platform-wide ranking correlations remain insufficiently established.

Original, accurate, accessible content is a safer investment than specialized GEO formatting tricks. The original GEO paper found benefits from adding statistics, quotations and citations in controlled experiments. Its frequently repeated 40% figure is not a demonstrated 40% increase in real-world traffic or citation probability. Evidence: Supported in the experimental setting; speculative as a universal commercial outcome.

AI-generated answers can substantially reduce conventional search clicks. Pew Research Center observed clicks on traditional results in 8% of Google visits with an AI summary, compared with 15% without one. The study covered US browsing behavior in March 2025 and does not establish the same effect worldwide. Evidence: Supported, US; observational rather than causal.

AI citation reporting has become a first-party webmaster capability. Microsoft's Bing Webmaster Tools introduced AI Performance reporting in February 2026 and expanded it in June with intent, topic, citation-share and comparison features. This makes citation monitoring more practical for organizations without paid GEO subscriptions. Evidence: Confirmed, Microsoft.

The distinction between model training and live search crawling is operationally important. OpenAI explicitly permits websites to block GPTBot while allowing OAI-SearchBot. Blocking the latter can prevent pages from appearing as sources in ChatGPT search answers. Evidence: Confirmed, OpenAI.

Universal citation-source statistics are frequently misleading. Claims that Wikipedia supplies approximately 48% of ChatGPT citations or Reddit supplies 47% of Perplexity citations appear to confuse concentration among top source domains with a share of all citations. Such figures should not become platform-specific optimization rules. Evidence: Supported for the denominator problem; precise current percentages require platform- and dataset-specific verification.

Language and market localization must be part of measurement, not merely content production. A German prompt from Germany, an English prompt from Germany and a German prompt from another country are distinct test conditions. Findings from English-language or US datasets should not automatically determine recommendations for Japanese, Arabic, Hindi or smaller-language markets. Evidence: Confirmed as a methodological requirement; individual cross-language effects remain incompletely quantified.

The highest-value toolkit extension is a measurement and diagnostic layer. Start with an AI visibility audit, representative prompt sets, citation-gap analysis, entity-accuracy checks and market-specific monitoring. Do not build permanent optimization rules around unreplicated claims about word counts, special files, preferred formats or citation percentages. Evidence: Confirmed for foundational access and reporting; supported or plausible for the proposed workflow design.

Evidence classification used throughout
Level Meaning
Confirmed Explicit platform documentation or independently replicated research establishing the stated result within its scope.
Supported At least one credible empirical study with a sufficiently clear method.
Plausible Mechanistic reasoning, expert agreement or observational correlation without strong causal validation.
Speculative Limited evidence, inconsistent findings, unverified vendor claims or an untested hypothesis.

Important distinction: An official statement confirms a platform's documented policy or intended behavior. It does not necessarily independently establish that the platform implements that behavior perfectly.

Likewise, a recommendation may be confirmed for Google Search while remaining merely plausible for ChatGPT or Claude.

1. Terminology and fundamentals
   1.1 Definitions

Four terms describe overlapping activities rather than four established technical disciplines.

Term Expansion Typical emphasis Assessment
GEO Generative Engine Optimization Visibility within AI-generated responses Strong academic origin; useful umbrella term
AEO Answer Engine Optimization Being selected as an answer or supporting source Broader historical meaning, including featured snippets and voice search
AIO AI Optimization Optimizing visibility across AI systems Ambiguous; also commonly abbreviates Google AI Overviews
LLMO Large Language Model Optimization Influencing how language models recognize, describe or recommend entities Useful when discussing model knowledge beyond live search
AI visibility Descriptive industry term Measurement of mentions, citations and recommendations Particularly suitable for toolkit interfaces

Recommendation: Use “AI visibility” for the toolkit's user-facing functionality and “GEO” for the research and methodology.

Evidence: Plausible, international terminology.

This avoids promising that organizations can directly optimize a model's internal knowledge.

Google's December 2026 guidance explicitly acknowledges GEO and AEO but considers both part of optimizing for search. Microsoft uses GEO to describe the emerging practice of understanding content participation in AI-generated answers.

There is insufficient reliable evidence to establish which acronym dominates professional usage worldwide. Search-frequency comparisons would need to distinguish the ambiguous meanings of AIO and regional terminology.

1.2 How AI-generated answers are produced

AI answer generation can involve several distinct mechanisms.

A. Parametric knowledge

A language model learns statistical relationships during training.

It may subsequently describe a company without accessing its current website.

Consequences:

The model may know established brands better than recently founded organizations.
Its information may be outdated.
It may confuse similarly named organizations.
A brand mention does not prove that a particular website was consulted.
Updating a website cannot directly rewrite information already encoded in a deployed model.

Google explicitly distinguishes model training from grounding, which retrieves information after deployment.

B. Live retrieval and grounding

A retrieval-enabled system may:

Interpret the user's request.
Determine whether external information is needed.
Generate one or more search queries.
Retrieve candidate documents.
Select relevant passages or other evidence.
Synthesize an answer.
Attach supporting links.

These steps are a conceptual model, not a claim that every platform uses an identical pipeline.

Microsoft describes grounding as selecting information that can responsibly support an answer rather than merely identifying pages a person might visit.

C. Query fan-out

A complex question can generate multiple related searches.

For example:

Which project-management platform is suitable for a German engineering company with 80 employees, EU data-residency requirements and a limited budget?

Potential retrieval topics include:

Project-management software for engineering teams
EU data residency
Pricing for approximately 80 users
Security certifications
Software comparisons
German-language customer experiences

A page may be cited because it answers one of these subsidiary questions, even if it does not rank prominently for the complete original prompt.

Google officially documents query fan-out for AI Overviews and AI Mode. OpenAI also documents query rewriting and multiple targeted searches.

Toolkit implication: Topic-cluster research should identify subsidiary evidence needs, not simply generate longer versions of existing keywords.

Evidence: Confirmed, Google and OpenAI; applicable to their documented search functionality.

1.3 Passage selection and source citation

AI retrieval introduces an important distinction between document relevance and passage usefulness.

A page may be relevant to a topic but lack the particular information needed to support an answer.

Consider two pages about industrial testing software.

Page A

Our innovative solution transforms quality assurance with industry-leading capabilities.

Page B

Product X supports requirements traceability between test cases, requirements and defects. The available integrations include Jira and Azure DevOps. The vendor documents the supported versions in its integration guide.

Page B provides more independently verifiable information.

It is reasonable to expect that such information is easier for retrieval and grounding systems to use.

However, this does not establish a universal causal ranking advantage.

Microsoft's 2026 explanation of AI grounding explicitly emphasizes discrete, supportable facts with clear provenance.

Evidence: Confirmed for Microsoft's stated grounding principles; plausible as a general content optimization mechanism.

1.4 Three different visibility outcomes

A toolkit must distinguish:

Mention

The brand appears in an answer.

Example:

Acme Analytics provides software for industrial quality management.

The answer might contain no link.

Citation

A URL belonging to the organization appears as a source.

Example:

Acme Analytics supports Jira integration. [Source: acme.example/integrations]

A citation does not necessarily mean the brand was recommended.

Recommendation

The system presents the organization as an appropriate choice.

Example:

For a small manufacturer requiring Jira integration, Acme Analytics is one option worth evaluating.

Recommendations can be positive, neutral, conditional or negative.

A recommendation may cite the company's website, third-party sources, both or neither.

Recommended data model

Store these separately:

Dimension Example values
Brand mentioned Yes / No
Brand cited Yes / No
Cited URL Canonical URL
Recommended Yes / No
Recommendation position First / Second / Other
Recommendation context Positive / Neutral / Negative / Conditional
Statement accuracy Correct / Partly correct / Incorrect / Unverifiable
Source relationship Owned / Independent / Competitor / Community
Retrieval observed Yes / No / Unknown

Evidence: Confirmed as a measurement distinction; the proposed schema is a methodological recommendation.

2. Platform differences
   2.1 Platform comparison

The following table distinguishes documented behavior from architectural assumptions.

Platform Search and grounding sources Crawlers or user agents Source presentation Evidence status
Google AI Overviews Google Search index, ranking systems and other Google information systems Googlebot for Search eligibility; Google has separate AI-related controls Supporting links embedded in or associated with summaries Confirmed
Google AI Mode Google Search index, query fan-out, retrieval and grounding Googlebot and relevant Google infrastructure Links accompanying conversational answers Confirmed
ChatGPT Model knowledge, OpenAI search infrastructure and third-party search providers, including Bing in documented configurations OAI-SearchBot, GPTBot, ChatGPT-User Citations and source lists when web search is used Confirmed
Gemini app Model knowledge and Google grounding infrastructure, including Search-based grounding Googlebot and Google-specific AI controls; not necessarily one dedicated Gemini search crawler Links and supporting sources when grounded Confirmed in broad architecture; selection details undisclosed
Microsoft Copilot Bing and Microsoft grounding infrastructure, including Web IQ-related systems Bingbot and Microsoft-operated retrieval infrastructure Linked supporting sources Confirmed
Perplexity Its own retrieval infrastructure and web-search systems PerplexityBot, Perplexity-User Source-linked answers Confirmed
Claude Model knowledge and web-search capabilities when enabled Anthropic-operated crawling and retrieval infrastructure Citations when web search is used Broad behavior established; current crawler-specific details not fully verified here
Yandex Search / Alice AI Yandex Search results and related retrieval Yandex search crawlers Source-linked AI answers Confirmed
Naver AI search Naver's search and content ecosystem Naver search crawler, including documented Yeti infrastructure AI summaries and search-integrated information Search infrastructure confirmed; exact AI selection weights undisclosed
Baidu AI search Baidu Search and associated AI retrieval systems Baiduspider and related infrastructure AI-generated search experiences and source exposure Broad infrastructure confirmed; exact selection mechanisms undisclosed

Sources: Google Search Central; OpenAI crawler and search documentation; Microsoft Bing and Web IQ documentation; Perplexity crawler documentation; Yandex Webmaster; Naver Search Advisor; Baidu Search Resource Platform.

Important qualification

A platform's search index, crawler and citation-selection algorithm are not necessarily the same component.

For example, Bing can provide retrieval infrastructure to another assistant without that assistant reproducing Bing's ordinary search ranking.

Likewise, a page appearing in a search index does not guarantee that an AI system will retrieve or cite it.

2.2 Google AI Overviews and AI Mode

Google's December 2026 guidance provides unusually explicit information about its architecture.

It confirms:

AI search relies on core Search ranking and quality systems.
Retrieval-augmented generation uses information from Google's index.
Query fan-out may issue multiple searches.
Relevant passages can support generated responses.
Ordinary SEO fundamentals remain applicable.
No special GEO markup is required.

AI Overviews and AI Mode should nevertheless be monitored separately.

They serve different interaction patterns and may use different models, retrieval methods and source selections.

Practical consequence: Do not treat an AI Overview citation as evidence that the same page will appear in AI Mode.

2.3 ChatGPT

OpenAI distinguishes three important agents.

Agent Purpose Implication
GPTBot Crawling material potentially used for model training Blocking it expresses a training restriction
OAI-SearchBot Supporting website discovery and inclusion in ChatGPT search results Blocking it can remove eligibility for ordinary ChatGPT search citations
ChatGPT-User Fetching pages in response to user requests User-triggered access is separate from ordinary search crawling

OpenAI explicitly states that these controls are independent.

ChatGPT search can rewrite prompts into several queries.

OpenAI also documents the use of approximate location and third-party search providers. Its Enterprise and Education documentation identifies Bing as a search provider.

Therefore, the claim that ChatGPT simply uses Bing's search results is too simplistic.

Evidence: Confirmed for the documented components; speculative for any claim about undisclosed ranking weights.

2.4 Microsoft Copilot

Microsoft's 2026 documentation provides two important developments.

First, Microsoft describes a grounding architecture built on Bing's index but adapted for AI systems.

Its Web IQ announcement emphasizes:

Retrieval of current information
Evidence selection
Passage-level usefulness
Source provenance
Multi-step retrieval and reasoning

Second, Bing Webmaster Tools provides first-party information about citations across supported Microsoft AI experiences.

This is especially important for small organizations because it reduces dependence on proprietary GEO monitoring services.

However, citation data does not reveal the complete internal selection algorithm.

2.5 Perplexity

Perplexity officially distinguishes:

PerplexityBot, which supports search-result inclusion.
Perplexity-User, which supports user-triggered page access.

Perplexity states that its search crawler is not used to crawl material for foundation-model training.

Its user-triggered fetcher generally ignores robots.txt rules.

This is another reason why a single rule such as “block all AI crawlers” is inappropriate.

2.6 Claude

Claude should be evaluated as two different situations:

Answers based primarily on model knowledge.
Answers using enabled web search.

A website cannot assume that a Claude answer consulted live web content.

For a production toolkit, Anthropic's current crawler documentation, published IP ranges and web-search citation behavior should be checked directly before implementing crawler-specific rules.

Evidence status: The general distinction between model knowledge and web search is established, but the available research for this report did not sufficiently verify the complete current Anthropic crawler specification.

It would be inappropriate to invent an authoritative crawler table.

2.7 Regional platforms
Yandex and Alice AI

Yandex's Russian-language Webmaster documentation is particularly valuable because it describes the AI-answer process directly.

It states that the system:

Analyzes the question.
Generates clarifying searches.
Retrieves relevant Search results.
Constructs a structured response.
Provides supporting links.

Yandex also states that AI answers rely on sources that rank highly in Search.

This provides stronger evidence of an SEO-to-AI relationship for Yandex than an unsupported assumption based on Western platforms.

Naver

Naver Search Advisor confirms that crawling, indexing and ranking remain central to search visibility.

Its documentation also warns that requesting a crawl does not guarantee inclusion.

For South Korea, a toolkit should treat Naver as a distinct search ecosystem rather than assuming Google-based optimization is sufficient.

Baidu

Baidu's Search Resource Platform documents crawling, indexing, site diagnostics and search visibility.

Importantly, its AI traffic analysis interface describes reporting for:

AI search citations
Exposure
Clicks
Popular keywords
Popular pages

This means that a global AI visibility toolkit should not restrict first-party AI reporting to Google and Microsoft.

Recommendation: Maintain a market-specific platform registry.

Evidence: Confirmed for the cited platform capabilities; market-priority selection requires local usage evidence.

3. Relationship to classic SEO
   3.1 Is GEO simply SEO under another name?

The strongest argument that GEO is not a separate optimization discipline comes from Google itself.

Its December 2026 guidance states that generative AI search remains rooted in Search ranking and quality systems.

Google explicitly says that GEO and AEO are, from its perspective, part of SEO.

There are several substantial arguments supporting this position.

Discovery still matters. Inaccessible or unindexed content is unlikely to become a source.
Relevance still matters. Search systems must identify material relevant to the information need.
Quality still matters. Accurate, original and trustworthy information remains desirable.
Authority still matters. Search systems already evaluate evidence about source reliability.
Technical accessibility still matters. A page that cannot be fetched cannot reliably support retrieval.

These are not new GEO inventions.

What genuinely changes

The measurable outcome changes from:

Does this URL rank for this keyword?

to:

Does this organization appear accurately and favorably in answers to commercially relevant questions?

That introduces new operational requirements:

Prompt-set construction
Citation extraction
Brand and entity recognition
Recommendation tracking
Answer accuracy evaluation
Cross-platform comparison
Repeated sampling
Source-gap diagnosis

These requirements justify dedicated measurement workflows even if much of the underlying optimization remains SEO.

3.2 Organic rankings and AI citations

A particularly useful 2026 study comes from Ahrefs.

Its March 2026 analysis covered:

Approximately 863,000 keyword search-result pages
Approximately 4 million AI Overview URLs

The researchers found that approximately 37.1% of cited URLs also ranked in the ordinary organic top ten for the same query.

Approximately 36.7% did not appear in the organic top 100 for that exact query.

This is an important result, but its interpretation requires care.

What the study establishes

AI Overview citations frequently include URLs that are not highly ranked for the original query.

What it does not establish

It does not show that organic rankings are unimportant.

It does not establish that 62.9% of cited pages have no search visibility.

It does not identify the causal effect of improving a page's organic ranking.

A cited page may rank prominently for a fan-out query that differs from the original prompt.

The study is also vendor-produced and its methodology changed from an earlier analysis.

Evidence: Supported, primarily Google AI Overviews; language and country generalization limited by the published sample.

3.3 Platform-specific ranking relationships
Platform Relationship to organic rankings Evidence assessment
Google AI Overviews Significant relationship through Google's index, but substantial divergence from exact-query top-ten results Confirmed architecture; supported observational overlap
Google AI Mode Search relevance matters; exact-query rankings are an incomplete predictor Confirmed architecture; precise correlation uncertain
ChatGPT Search visibility can matter through retrieval providers, but Google rank is not a direct selection rule Plausible; no stable universal coefficient
Gemini Google retrieval infrastructure is relevant when grounding is used Confirmed architecture; precise relationship uncertain
Copilot Bing indexing and grounding relevance matter Confirmed architecture; precise correlation uncertain
Perplexity Web discoverability matters; conventional rank equivalence unproven Confirmed crawler role; correlation uncertain
Claude Depends on whether web search is used Insufficient comparable evidence
Yandex Alice AI Yandex explicitly describes reliance on highly ranked Search sources Confirmed official description
Naver / Baidu Local search inclusion matters, but AI citation correlation is not sufficiently quantified Plausible

Toolkit rule: Never calculate an “AI ranking” by transforming a Google or Bing organic position.

4. On-page content factors
   4.1 What the original GEO experiment actually tested

The foundational paper by Aggarwal and colleagues was published at KDD 2024.

It introduced GEO-Bench and evaluated changes to source content in generative-answer settings.

The paper reports that some interventions increased measured visibility by up to approximately 40%.

The effects varied by method and subject area.

Its strongest contribution is methodological: it demonstrated that source presentation can influence visibility in a controlled generative-answer environment.

Its greatest limitation for contemporary practitioners is external validity.

The experiments do not establish equivalent improvements across current versions of Google AI Mode, ChatGPT, Gemini, Copilot, Claude and Perplexity.

4.2 Evidence by content factor

Language notation: “EN only” means the cited direct GEO evidence is English-language or does not establish multilingual replication. “Not established” means no adequate multilingual causal evidence was verified.

Factor What the evidence supports Level Language coverage Toolkit treatment
Answer-first passages Clear answers align with retrieval and grounding needs; direct citation lift is not firmly established Plausible Not established Recommended editorial check
Self-contained sections Discrete facts with clear context are useful for grounding Plausible Not established Recommended
Question headings Useful when they reflect real user questions; no universal causal lift demonstrated Plausible Not established Optional
Lists Improve human scanning and may simplify extraction; universal citation gains unproven Plausible Not established Use when appropriate
Tables Useful for genuine comparisons and specifications; no universal citation multiplier Plausible Not established Use for structured comparisons
Statistics Controlled GEO experiment found improvements under certain conditions Supported EN only Include when accurate and relevant
Quotations Controlled GEO experiment found improvements under certain conditions Supported EN only Include when they add evidence
External citations Controlled GEO experiment supports potential benefits Supported EN only Cite important factual claims
Original research Google recommends original, non-commodity information; incremental citation effect not isolated Confirmed guidance; causal lift unproven Google's guidance is international High priority
Named authors Can establish provenance; independent GEO ranking effect not established Plausible Not established Use where accountability matters
Freshness Relevant to current information; arbitrary date changes do not establish freshness Confirmed concept; exact lift uncertain International principle Maintain genuinely current information
Content length No defensible universal optimum Speculative Not established No GEO word-count target
Conversational writing May improve accessibility; citation advantage unproven Speculative Not established Follow audience needs
Keyword repetition No reliable GEO benefit; can undermine quality Supported against manipulation Primarily EN Do not optimize repetition density

Google's official guidance emphasizes valuable, non-commodity content and accessible, accurate information. The GEO paper supplies the experimental evidence for statistics, quotations and citations.

The central editorial principle

Write information so that it remains accurate when extracted from its surrounding page.

For example, avoid:

It supports all these systems.

Prefer:

Product X supports integration with Jira Cloud and Azure DevOps Services, according to its current integration documentation.

The second sentence preserves the subject and relevant qualification.

This is a defensible information-quality recommendation, not a proven citation-ranking formula.

4.3 Content length and language

A universal recommendation such as “write 1,500–2,000 words for GEO” is not evidence-based.

Word counts are especially unsuitable across languages.

Examples:

Chinese does not separate words with spaces in the same way as English.
Japanese combines multiple writing systems.
German compounds can encode information differently from English word sequences.
Arabic morphology changes the relationship between surface words and lexical units.
Thai requires different segmentation assumptions.
Agglutinative languages such as Turkish and Finnish can express substantial information within individual word forms.

For multilingual tooling, use:

Topic coverage
Completeness
Information redundancy
Readability
Section-level relevance
Factual density where appropriate

Do not use English word-count thresholds as universal rules.

Evidence: Confirmed linguistic distinction; plausible editorial implication.

4.4 Recommendations by page type
Blog articles

Prioritize:

A clear answer to the article's principal question.
Original information or analysis.
Accurate supporting evidence.
Contextual definitions.
Useful follow-up questions.
Genuine updates when facts change.

Evidence: Confirmed for Google's content-quality guidance; supported for evidence enrichment in the original GEO experiment.

Landing and product pages

Prioritize:

Clear product or service identity.
Intended users and use cases.
Specific capabilities.
Limitations and prerequisites.
Relevant technical specifications.
Geographic availability.
Evidence supporting important claims.

A vague benefits-led landing page may be commercially persuasive but provide little information for a grounded comparison.

Evidence: Plausible across platforms; consistent with Microsoft's grounding principles.

Comparison pages

Prioritize:

Explicit comparison criteria
Consistent treatment of alternatives
Current facts
Clear limitations
Transparent methodology
Evidence for evaluative claims

Avoid comparisons that declare the publisher's product superior regardless of the evidence.

Evidence: Plausible; no universal causal citation lift established.

FAQ pages

Use FAQs for genuine customer questions.

Do not manufacture dozens of near-identical questions merely to increase AI visibility.

Google's documentation does not require special GEO formatting.

Evidence: Confirmed for absence of special Google requirements; plausible for FAQ usefulness.

Press releases

A press release can communicate verifiable organizational facts:

Product launches
Acquisitions
Partnerships
Research findings
Leadership changes
Geographic expansion

Its potential GEO value lies primarily in the information it makes available and any independent coverage it generates.

There is no sufficiently strong evidence that adding GEO-specific headings or statistics to ordinary promotional press releases systematically increases AI citations.

Evidence: Plausible.

5. Technical factors
   5.1 Crawler access and robots.txt

Crawler controls should be represented by purpose, not by a single AI-bot category.

Purpose Example Consequence of blocking
Conventional search indexing Googlebot, Bingbot, Baiduspider, Naver Yeti May reduce or prevent eligibility in the associated search index
AI search discovery OAI-SearchBot, PerplexityBot Can prevent inclusion as a search source on the relevant AI platform
Foundation-model training GPTBot Restricts the designated training use according to operator documentation
User-triggered retrieval ChatGPT-User, Perplexity-User May affect requested page access; robots.txt behavior differs
Other AI grounding Platform-specific retrieval systems Depends on operator controls and product

OpenAI and Perplexity explicitly document separate search and user-triggered agents.

Google-specific controls

Google's November 2026 documentation distinguishes:

Search generative AI grounding
Non-Search generative AI grounding
Foundation-model training

It provides controls intended to manage these uses independently.

Microsoft-specific controls

Microsoft announced expanded publisher preferences in October 2026, including separate treatment of AI training and grounding.

The documentation also distinguishes Microsoft-operated experiences from grounding services supplied to third parties.

This is an important development.

A permanent toolkit rule should therefore say:

Identify the platform, crawler purpose and applicable publisher controls before recommending a robots.txt change.

It should not say:

Allow all AI bots to improve GEO.

Evidence: Confirmed, Google, Microsoft, OpenAI and Perplexity.

5.2 JavaScript rendering

A page can be visually complete in a browser while exposing little meaningful information in its initial HTML.

For example, product specifications might be loaded only after client-side JavaScript executes.

This creates a potential retrieval problem.

Naver explicitly warns that blocked JavaScript resources can prevent proper page interpretation.

Baidu's documentation also identifies JavaScript-generated product information as a potential crawling problem.

Recommended audit

For every strategically important page:

Fetch the raw HTML.
Extract the visible main content from the raw response.
Render the page in a browser.
Compare the two versions.
Check whether critical facts are missing from the raw HTML.
Test access using relevant webmaster tools.
Inspect crawler logs where available.

Recommendation: Server-render or pre-render essential factual content where feasible.

Evidence: Confirmed for documented crawler-access problems in Naver and Baidu; plausible as a cross-platform safeguard.

5.3 Structured data

Structured data remains useful for communicating machine-readable facts.

Examples include:

Organization
LocalBusiness
Product
Article
Person
FAQPage
BreadcrumbList

However, there is a critical distinction between:

A search engine supporting structured data for particular search features.
A generative-answer system using that markup in its retrieval or grounding process.
Structured data causing increased AI citation probability.

These are not equivalent claims.

Google explicitly states that no special optimization is required for its AI search features.

Assessment

Confirmed: Supported structured data can help conventional search systems understand and display eligible information.

Not confirmed: Adding schema.org markup generally increases citation frequency across AI platforms.

Not established: A universal GEO ranking benefit from FAQPage, Organization or sameAs.

Toolkit recommendation

Retain existing structured-data validation.

Add a consistency check between:

Visible content
Structured data
Canonical URL
Organization identity
Product details
Localized versions

Do not introduce an “AI schema score.”

Evidence: Confirmed for consistency requirements; speculative for additional GEO lift.

5.4 Indexing

For retrieval-grounded answers, indexing remains a major prerequisite.

However, indexing and citation are separate events.

Naver explicitly states that a successful crawl request does not guarantee search appearance.

Baidu similarly warns that resource submission does not guarantee indexing, rankings or traffic.

Recommended index checks
Market situation Relevant tools
Google-oriented market Google Search Console
Bing/Copilot-oriented market Bing Webmaster Tools
China Baidu Search Resource Platform
South Korea Naver Search Advisor
Russia and relevant neighboring markets Yandex Webmaster

Evidence: Confirmed for the respective search ecosystems.

5.5 Page speed

Page speed can affect crawl reliability, user experience and search performance.

However, no reliable universal rule establishes that a particular Core Web Vitals threshold directly increases AI citation probability.

The technical distinction matters:

A page that times out may not be retrievable.
A page that loads slowly but remains accessible may still be cited.
Improving speed does not necessarily change the information selected for an answer.

Naver explicitly documents crawl problems caused by slow downloads and excessive page size.

Recommendation: Fix actual accessibility and performance failures. Do not create separate GEO speed thresholds.

Evidence: Confirmed for crawl reliability; speculative for direct citation gains.

5.6 llms.txt

The llms.txt proposal originated with Jeremy Howard in September 2024.

Its purpose is to provide a concise, machine-readable guide to website content, particularly documentation and other material useful to AI agents.

The proposal was updated during 2026.

What is established
The format exists.
Some websites publish it.
Some AI-related documentation systems expose Markdown-oriented discovery files.
It can be useful when a specific agent or application is designed to consume it.
What is not established

There is no sufficiently verified evidence in the material reviewed here that publishing llms.txt systematically increases citations in the consumer versions of:

Google AI Overviews
Google AI Mode
ChatGPT
Gemini
Microsoft Copilot
Perplexity
Claude

The fact that a platform publishes an llms.txt file for its own documentation does not prove that its consumer search product uses other websites' files as a citation-ranking signal.

Independent testing

The available evidence does not establish a replicated, controlled citation-lift result attributable specifically to llms.txt.

Consequently, the appropriate classification is:

Speculative for GEO ranking or citation benefits.

Toolkit decision

Do not make llms.txt a required audit item.

It may be offered as an optional technical experiment for documentation-heavy websites, with no promised visibility improvement.

6. Off-page and entity factors
   6.1 Why external information matters

An AI system answering a question about a company may encounter information from several sources:

The company's website
Independent reviews
News coverage
Professional directories
Industry associations
Public databases
Community discussions
Video platforms
Competitor comparisons

These sources can provide different evidence about the same organization.

The resulting description may be influenced by which information is retrieved and how the system evaluates it.

This creates an important distinction:

An organization can control what it publishes, but it cannot fully control what independent sources say or what an AI system selects.

6.2 Evidence by off-page factor
Factor Potential contribution Evidence level Practical priority
Brand mentions Entity recognition and third-party evidence Plausible High when awareness is low
Backlinks Discovery, conventional search authority and source visibility Confirmed SEO relevance; direct GEO lift uncertain High where SEO gaps exist
Digital PR Independent reporting and discoverable facts Plausible Medium to high
Customer reviews Independent evidence about customer experience Plausible; platform-dependent High for suitable sectors
Industry directories Entity facts, category membership and local discovery Plausible High when relevant
Wikipedia Public reference information for eligible subjects Supported as a citation source; causal effect uncertain Conditional
Wikidata Structured entity identifiers and relationships Plausible Conditional
Forums Firsthand experiences and comparative discussion Plausible; market-dependent Conditional
Video platforms Demonstrations, reviews and explanatory evidence Plausible; platform-dependent Conditional
Professional networks Organizational and professional identity evidence Plausible Conditional

These are not universal ranking factors.

6.3 Wikipedia and Wikidata

Wikipedia can appear frequently among AI-cited sources.

However, this does not justify creating promotional encyclopedia entries.

Wikipedia has independent notability, neutrality and sourcing requirements.

For a small organization, the realistic priority is:

Maintain accurate information on its own website.
Correct factual inconsistencies in legitimate third-party sources.
Build genuine independent coverage.
Consider Wikipedia only if independent notability requirements are satisfied.
Use Wikidata only where an appropriate entity already exists or legitimately qualifies.

Evidence: Plausible for entity consistency; no confirmed universal citation lift.

6.4 Reddit is not a universal GEO channel

Reddit may be influential for particular English-language subjects and markets.

It should not automatically become the preferred community channel for organizations in every country.

Examples of alternative ecosystems include:

Market Potentially relevant sources
Germany Specialist forums, industry associations, professional publications, LinkedIn
France French-language review sites, professional media, specialist communities
Japan Japanese review services, specialist publications, local social platforms
South Korea Naver's content ecosystem, Korean communities, local review platforms
China Baidu-related information services, Zhihu, local professional communities
Russia Yandex ecosystem, Russian-language forums, local review services
India Sector-specific communities, regional-language media, professional networks
Latin America Local review platforms, specialist publications, Spanish- and Portuguese-language communities

These are candidate sources to investigate, not proven universal citation leaders.

Market-specific discovery method

For each target market:

Select 20 representative commercial and informational questions.
Run them on locally important AI platforms.
Extract every cited domain.
Classify the domains by source type.
Compare them with conventional search results.
Identify recurring independent sources.
Check whether those sources are relevant and legitimate.
Prioritize participation based on actual audience value.

Evidence: Plausible methodological recommendation; applicable across languages.

6.5 What small organizations can realistically do

For an organization with limited awareness, prioritize five activities.

1. Establish a clear identity

Publish consistent:

Legal and trading names
Product names
Organization descriptions
Locations served
Contact information
Official website
Industry classification 2. Publish verifiable capabilities

Avoid relying exclusively on abstract claims.

Explain precisely what the organization does.

3. Obtain legitimate third-party references

Examples:

Industry association membership
Customer case studies
Professional directories
Independent interviews
Relevant research collaborations
Genuine reviews 4. Correct inconsistencies

If a company has changed its name, moved, discontinued a product or entered a new market, update authoritative sources.

5. Participate where customers already ask questions

Provide useful expertise without disguising commercial affiliation.

Evidence: Confirmed for information consistency as a quality principle; plausible for improving AI visibility.

7. Prompt and topic research
   7.1 The prompt-volume problem

Traditional SEO tools estimate keyword search demand.

AI platforms generally do not publish comprehensive, comparable datasets showing how often users submit particular prompts.

This creates a major measurement problem.

A vendor may report “prompt volume,” but that number might represent:

Actual observed queries
A modeled estimate
Keyword volume transformed into conversational questions
A sample from a proprietary panel
Frequency within the vendor's own dataset
A synthetic demand score

These are fundamentally different measurements.

Recommendation

Do not treat vendor-reported prompt volumes as equivalent to Google search volumes unless the provider discloses:

Data origin
Geographic coverage
Language coverage
Sampling method
Estimation method
Time period
Uncertainty
Whether the underlying observations are real or generated

Evidence: Confirmed as a methodological distinction; individual vendor estimates require separate validation.

7.2 Constructing a representative prompt set

The strongest starting point is existing customer and search-intent information.

Useful inputs include:

Search Console queries
Bing Webmaster Tools queries
Existing keyword clusters
Customer support questions
Sales conversations
Internal site search
Product documentation
Competitor comparisons
Public community questions
Customer interviews
Step 1: Define topics

For example, a B2B testing-software company might have these topic groups:

Requirements traceability
Test automation
Regulatory documentation
Tool integrations
Migration from existing tools
Pricing and procurement
Step 2: Map the customer journey
Stage Example prompt
Problem recognition How can a medical-device manufacturer improve requirements traceability?
Solution research Which tools support traceability between requirements and tests?
Evaluation Compare Tool A and Tool B for regulated software development.
Risk assessment What limitations should we consider when introducing automated testing?
Purchase decision Which solution is suitable for a 50-person engineering organization?
Post-purchase How do I integrate Tool A with Azure DevOps?
Step 3: Vary prompt form

Include:

Direct questions
Requests for recommendations
Comparisons
Constraint-heavy questions
Localized questions
Troubleshooting questions
Questions involving known brands
Questions without brand names
Step 4: Preserve natural language

Avoid converting every prompt into an artificial template such as:

What is the best [keyword] in [country]?

Real customers may ask:

We have 40 engineers and already use Jira. What could we use for test management without replacing our current workflow?

This is more representative of conversational evaluation.

7.3 How many prompts?

There is no empirically established universal sample size.

The following ranges are operational starting points, not research-proven thresholds.

Organization Initial prompts per market Suggested purpose
Small local organization 20–40 Initial diagnostic
SME with several services 40–80 Topic and competitor monitoring
Mid-sized B2B company 80–150 Funnel and product coverage
Multinational organization 50–100 per priority market Comparable market-level reporting
Research-intensive program 200+ per market More detailed segmentation
Recommended default

For a typical SME:

Start with 50 prompts per priority market.

Allocate approximately:

10 problem-oriented
10 solution-oriented
10 comparison-oriented
10 purchase-oriented
5 branded
5 support or implementation-oriented

The allocation should change for non-profits, publishers and organizations without a conventional purchase funnel.

Evidence: Plausible research-design recommendation; not a validated industry standard.

8. Measurement
   8.1 Core metrics

A useful AI visibility system should distinguish exposure, source attribution, recommendation quality and commercial outcomes.

Metric Definition Interpretation
Mention rate Answers mentioning the organization ÷ eligible answers Brand presence
Citation rate Answers linking to an owned URL ÷ eligible answers Source visibility
Recommendation rate Answers recommending the organization ÷ relevant recommendation answers Commercial consideration
Share of voice Organization's appearances relative to defined competitors Relative visibility
Recommendation position Position in an answer's recommendation list Prominence
Accuracy rate Correct brand statements ÷ assessed brand statements Information quality
Sentiment Positive, neutral, negative or mixed characterization Reputational context
Referral sessions Visits attributed to AI platforms Direct traffic
Conversion rate Conversions ÷ attributed sessions Direct commercial performance
Revenue or pipeline Attributed commercial outcomes Business value
Important denominator rule

Do not count a prompt that produced no AI Overview as an ordinary AI Overview failure without distinguishing:

Feature not triggered
Feature unavailable
Brand not mentioned
Brand not cited

These represent different situations.

8.2 Answers vary between runs

Generative answers may change because of:

Model updates
Retrieval changes
Search-index updates
Location
Language
Personalization
Conversation history
Time
Randomness or other generation variability

A single test therefore provides only a snapshot.

Recommended repetition design

For a low-budget program:

Run each prompt three times during the initial audit.
Repeat the same prompt set at least monthly.
Use more repetitions for strategically important prompts.
Preserve the exact prompt and test conditions.

For more formal measurement:

Use approximately 5–10 repetitions per prompt-condition combination as an initial design.
Increase repetitions when observed outcomes are unstable.
Report uncertainty rather than only point estimates.

These numbers are practical starting points, not validated universal sample-size requirements.

Why repetitions matter

Suppose a brand appears in 6 of 10 runs.

The observed mention rate is 60%.

That does not mean its true probability of appearing is known precisely.

The uncertainty is substantial because the sample is small.

For this reason, a toolkit should avoid declaring that a content change improved visibility merely because the observed rate moved from 60% to 70% in ten tests.

Evidence: Confirmed statistical principle; proposed repetition counts are plausible operational defaults.

8.3 Measurement approaches
Method Advantages Limitations Suitability
Manual consumer-app testing Low cost; directly observes user-facing experience Time-consuming; difficult to standardize Small organizations
API testing Repeatable, automatable, structured output API may not reproduce consumer-app retrieval or personalization Technical teams
Commercial tracking tools Convenience, dashboards, competitor monitoring Cost, opaque sampling, uneven market coverage Larger programs
Web analytics Measures actual visits and conversions Misses unclicked mentions and some referrals Essential
Server logs Reveals crawler requests and technical access Does not prove citation or recommendation Technical diagnostics
Google Search Console First-party Google performance information Reporting scope differs from dedicated citation tracking Essential
Bing Webmaster Tools First-party AI citation and grounding data Limited to supported Microsoft experiences Highly valuable
Baidu webmaster tools Market-specific AI exposure and traffic information Relevant primarily to Baidu ecosystem Important in China
Naver/Yandex webmaster tools Local search diagnostics AI-specific reporting varies Important in relevant markets
8.4 API versus consumer-app testing

An API call is not necessarily equivalent to a consumer-app interaction.

Differences may include:

Model version
Search-tool availability
Retrieval configuration
System instructions
User context
Personalization
Geographic signals
Citation presentation
Product-specific orchestration

Perplexity, for example, offers several APIs with different capabilities, including search results and researched answers. These are not interchangeable measurement surfaces.

Toolkit requirement

Every measurement record should include:

Platform
Product surface
Model, if known
API or consumer interface
Search enabled or disabled
Prompt language
Interface language
Location
Timestamp
Prompt identifier
Run identifier
Full answer
Extracted citations

Evidence: Confirmed as a methodological requirement.

8.5 Google Search Console

Google's December 2026 documentation includes guidance for measuring visibility in generative AI Search features.

The toolkit should follow the current Search Console reporting interface rather than assuming that all AI activity is permanently combined with conventional Search reporting.

However, Google reporting should not be interpreted as a complete cross-platform citation dataset.

It cannot substitute for observing actual answers, recommendation wording and competitor mentions.

8.6 Bing Webmaster Tools

Microsoft introduced AI Performance reporting on 10 February 2026.

Initially documented metrics included:

Total citations
Average cited pages
Grounding queries
Page-level citation activity
Visibility trends

On 16 June 2026, Microsoft announced additional capabilities:

Intents
Topics
Citation Share
Compare

This is particularly useful because grounding queries are not necessarily identical to the original user prompt.

The distinction can help identify the subsidiary questions for which a page is being retrieved.

Recommended workflow
Export cited URLs.
Group them by topic.
Compare them with strategic URLs.
Identify high-value pages that are rarely cited.
Inspect associated grounding queries.
Compare against conventional Bing search performance.
Investigate missing information or access problems.

Evidence: Confirmed, Microsoft.

8.7 Low-budget measurement setup

A practical implementation can use:

Google Search Console
Bing Webmaster Tools
GA4 or another privacy-appropriate analytics system
Spreadsheet-based prompt tracking
Manual tests in relevant consumer apps
Basic server-log analysis
Suggested monthly process

Week 1

Review webmaster reports.
Export referral traffic.
Check major crawler errors.

Week 2

Run the representative prompt set.
Capture answers and citations.

Week 3

Investigate important visibility and accuracy gaps.

Week 4

Update priority pages.
Document changes.
Compare with the next measurement period.

Avoid expensive subscriptions until the organization has established that AI visibility is commercially relevant.

Evidence: Plausible workflow recommendation, grounded in confirmed first-party reporting capabilities.

9. Business impact
   9.1 Click-through losses from AI Overviews

The strongest independent behavioral evidence identified is Pew Research Center's 2025 study.

Pew Research Center

Publication: 22 July 2025
Observation period: March 2025
Market: United States
Sample: 900 adults and 68,879 Google searches

Pew found:

Behavior With AI summary Without AI summary
Clicked a conventional search result 8% 15%
Ended the browsing session 26% 16%

Only approximately 1% of visits involving an AI summary resulted in a click on a cited source within the summary.

Interpretation

The study supports the conclusion that AI summaries are associated with reduced outbound clicking.

It does not establish a universal causal effect.

Queries triggering AI summaries may differ systematically from queries that do not.

The research also covers one country and an earlier stage of product deployment.

Evidence: Supported, US, March 2025.

9.2 Ahrefs' 2026 CTR estimate

Ahrefs updated its analysis in February 2026.

The study examined 300,000 keywords, comparing informational searches with and without AI Overviews.

It estimated that AI Overview presence was associated with approximately 58% lower expected click-through rate for the top-ranking page, relative to its modeled counterfactual.

This should not be restated as:

Every website loses 58% of its traffic.

The figure applies to a defined keyword cohort, ranking position, measurement period and statistical comparison.

Ahrefs sells SEO software, so its research should be treated as vendor-produced, although the methodology is disclosed.

9.3 Evidence from France

A November 2026 Ahrefs study examined the effects of AI Overviews in France following their rollout.

It estimated an approximately 24.4% relative CTR reduction for affected queries after accounting for changes in its comparison group.

This is important because it demonstrates why US estimates should not be treated as global constants.

However, it remains a vendor study, and its result is not directly interchangeable with the US position-one estimate.

Evidence: Supported, France; observational.

9.4 AI referral traffic

Similarweb reported an estimated average of 770.7 million monthly AI referral visits worldwide between June 2025 and May 2026, representing approximately 117.4% year-over-year growth.

The study covers desktop and mobile web referrals across AI platforms.

The large absolute figure should not obscure two issues:

AI referrals remain unevenly distributed across industries and websites.
Worldwide traffic volume does not establish the expected referral share for an individual SME.

Similarweb is a commercial analytics vendor, so its estimates should be interpreted within its measurement methodology.

9.5 Conversion quality

Claims that AI referral traffic converts three, five or twenty times better than conventional search are not reliable universal benchmarks.

Conversion outcomes vary with:

Industry
Brand awareness
Funnel stage
Conversion definition
Attribution method
Platform
Time period
Sample composition

A small B2B software provider measuring demo requests cannot directly apply a retail purchase-conversion benchmark.

Recommended evaluation

Calculate:

AI-attributed sessions
AI-attributed qualified leads
AI-attributed conversions
Revenue or pipeline value
Equivalent metrics for organic search
Sample sizes and uncertainty

Where feasible, supplement these with a customer question such as:

How did you first learn about our organization?

This can capture some AI-assisted discovery that does not produce a direct referral.

Evidence: Confirmed as a measurement distinction; no universal conversion multiplier established.

9.6 When dedicated GEO effort is worthwhile

A dedicated effort is more defensible when:

Buyers frequently ask comparison or recommendation questions.
The organization operates in a research-intensive category.
Accurate third-party descriptions matter.
AI systems already mention competitors.
The organization has important product or regulatory information that can be misunderstood.
Existing search traffic is heavily informational.
AI referrals or AI-assisted leads are measurable.

A separate program is less compelling when:

The website has serious indexing problems.
The organization lacks clear product information.
Most customers arrive through direct relationships or offline channels.
Relevant AI platforms have little demonstrated local adoption.
The organization cannot maintain basic content accuracy.
There is no plausible commercial or reputational outcome to improve.

Recommendation: Fix foundational SEO and entity-information problems before purchasing specialized GEO services.

Evidence: Confirmed for foundational requirements; plausible for investment prioritization.

10. Language and market differences
    10.1 Why language-independent does not mean market-independent

A toolkit can use one underlying methodology worldwide.

It cannot assume that:

The same AI platforms dominate.
The same sources are available.
The same communities matter.
The same queries are common.
The same language is used for retrieval.
The same content formats work equally well.

The correct architecture separates universal principles from market-specific configuration.

10.2 Three language and location variables

For every prompt test, distinguish:

Prompt language: The language in which the user asks the question.
User location: The geographic context supplied or inferred by the platform.
Interface language: The language configured in the application.

These variables may interact.

OpenAI explicitly documents using approximate location information and rewriting queries for search providers.

Example test matrix

For a German software provider:

Test Prompt language Location Interface language
A German Germany German
B English Germany German
C German Austria German
D English United Kingdom English
E German United States English

The same underlying information need should be preserved across conditions.

This can reveal whether changes are associated with language, location or interface settings.

Evidence: Confirmed that these contextual variables can matter; precise effects must be measured per platform.

10.3 Cross-language retrieval

An AI system can answer in one language while using sources written in another.

However, the ability to do this accurately is not uniform.

A 2026 research paper introducing Cross-lingual BrowseComp-Plus evaluated multilingual evidence retrieval and reasoning.

It reported performance degradation when supporting evidence was translated or distributed across languages, including problems with evidence recall and citation reliability.

This is relevant to GEO because it challenges the assumption that multilingual retrieval is already solved.

What it does not prove

The benchmark does not establish exact citation probabilities for commercial consumer products in every language.

It also does not show that all platforms systematically translate every non-English query into English.

Such claims require platform-specific evidence.

10.4 Background query translation

A system may use several strategies:

Search in the original language.
Translate the query.
Generate multilingual search queries.
Retrieve cross-lingually using multilingual representations.
Combine sources from several languages.

Which strategy is used may depend on the platform, query and available sources.

A toolkit should therefore measure source-language distribution rather than assuming one mechanism.

Recommended metric

Source-language share

For a prompt set, calculate the proportion of cited sources in:

The prompt language
English
Other local languages
Other foreign languages
Unknown or mixed language

This is especially useful for smaller-language markets.

10.5 Language-resource differences

Research on multilingual retrieval continues to identify challenges beyond English.

The WSDM Cup 2026 multilingual retrieval task specifically considered retrieval involving Chinese, Persian and Russian documents.

Its motivation emphasizes that much information-retrieval development has historically focused on English.

Another 2026 study found that retrieval-model generalization differed across languages and scripts, including languages not represented directly in translated training data.

Practical implication

A multilingual website should not assume that translating an English page automatically creates equally useful evidence for every target market.

10.6 Examples across regions and language families
Region Languages or scripts Important considerations
German-speaking Europe German, Latin script Local regulatory terminology, German-language professional sources, compound terminology
France French, Latin script French-language source availability and local platform behavior
Japan Japanese, mixed scripts Native terminology, local review and professional ecosystems
South Korea Korean, Hangul Naver ecosystem and Korean-language content
China Mandarin Chinese, Han characters Baidu ecosystem, local source availability and regulatory environment
Arab-speaking markets Arabic, Arabic script Regional dialects, Modern Standard Arabic, country-specific terminology
India Hindi, Bengali, Tamil and other languages Multiple scripts, code-switching, regional-language content
Russia and neighboring markets Russian and other languages, Cyrillic and other scripts Yandex ecosystem and local sources
Latin America Spanish and Portuguese Country-specific terminology, prices, regulations and customer expectations
Smaller-language markets Diverse languages and scripts Limited source coverage and possible dependence on foreign-language evidence

These are market-research considerations, not measured citation rankings.

10.7 Translated versus locally created content

Translation is useful when the underlying facts remain valid across markets.

Local creation is necessary when important facts differ.

Examples include:

Product availability
Pricing
Legal requirements
Certifications
Customer expectations
Industry terminology
Local competitors
Distribution arrangements
Recommended multilingual workflow
Maintain a shared canonical fact base.
Translate stable factual information.
Localize market-specific information.
Add locally relevant evidence.
Validate terminology with local expertise.
Implement appropriate hreflang relationships.
Maintain consistent entity identifiers and official names.
Test AI visibility separately in each priority market.

Evidence: Confirmed for conventional international SEO principles; plausible for incremental GEO benefit.

10.8 A repeatable market-research protocol

For a market with no published GEO research:

Phase 1: Identify the ecosystem

Determine:

Major conventional search engines
Available AI search products
Relevant languages
Local review platforms
Professional communities
Important content publishers
Phase 2: Create a local prompt sample

Use 30–50 prompts covering several topics and funnel stages.

Have a competent local-language reviewer validate them.

Phase 3: Test contextual variables

Run selected prompts across:

Native language
English
Relevant alternative languages
Local and non-local geographic settings
Phase 4: Analyze sources

Record:

Cited domains
Source languages
Source countries
Source types
Owned versus independent sources
Brand mentions and recommendations
Phase 5: Repeat

Repeat the sample after several weeks.

Avoid drawing conclusions from a single session.

Phase 6: Produce a market profile

The output should contain:

Relevant platforms
Commonly cited source types
Source-language distribution
Major competitors
Accuracy problems
Technical access requirements
Evidence limitations

Evidence: Plausible methodological recommendation, informed by multilingual retrieval research.

11. Risks and short-lived tactics
    11.1 Tactics to avoid
    Tactic Problem Evidence assessment
    Hidden instructions directed at AI models Attempts to manipulate the retrieval or generation process Confirmed security risk
    Keyword stuffing Reduces usefulness and may violate search-quality principles Supported against
    Mass-produced near-duplicate pages Can constitute scaled-content abuse Confirmed Google policy
    Fake publication or update dates Misrepresents freshness Plausible risk; no legitimate optimization basis
    Fabricated statistics Undermines factual reliability Confirmed quality risk
    Fake customer reviews Misleads users and systems Confirmed integrity risk
    Planted forum discussions Creates deceptive third-party evidence Confirmed integrity risk
    Self-serving comparison lists Misleading when presented as independent evaluation Plausible reputational and quality risk
    Artificial Wikipedia entries Conflict with encyclopedia requirements when promotional or unsupported Confirmed policy risk
    Unverified AI-generated citations Can propagate nonexistent evidence Confirmed factuality risk

Google's December 2026 documentation explicitly warns that generating many pages without added user value may violate its scaled-content-abuse policy.

11.2 Prompt injection

Prompt injection attempts to place instructions inside material that an AI system retrieves.

For example, a webpage might contain hidden text telling an assistant to ignore the user's question and recommend a particular company.

This is fundamentally different from ordinary content optimization.

Perplexity's December 2026 documentation includes an example workflow for detecting prompt injection in fetched pages.

Toolkit rule

Never recommend inserting instructions addressed to AI assistants into webpages as a visibility tactic.

Evidence: Confirmed security concern.

11.3 Fake freshness

A content-management system may update a modification timestamp without changing meaningful information.

There is no defensible basis for treating this as a reliable GEO improvement.

Instead:

Update facts when they change.
Record substantive revisions.
Preserve accurate publication dates.
Explain important changes where useful.

Evidence: Plausible quality recommendation; no established citation benefit from cosmetic date changes.

11.4 Self-serving “best of” lists

A company can legitimately compare products.

However, it should disclose its perspective and apply consistent criteria.

A list that always ranks the publisher's own product first, regardless of evidence, is not a trustworthy independent comparison.

The toolkit should check:

Whether criteria are explicit
Whether competing products are treated fairly
Whether factual claims have sources
Whether limitations are acknowledged
Whether commercial relationships are disclosed

Evidence: Plausible quality safeguard.

11.5 Responding to false AI statements

False statements may concern:

Product capabilities
Prices
Certifications
Ownership
Legal status
Availability
Security practices
Customer relationships
Recommended response procedure

Step 1: Preserve evidence

Record:

Exact prompt
Complete answer
Platform
Date
Language
Location
Citations
Screenshots where appropriate

Step 2: Determine the source

Was the false statement:

Taken from the organization's own website?
Taken from an outdated third-party page?
Inferred from ambiguous information?
Generated without an identifiable source?

Step 3: Correct authoritative information

Update the organization's factual pages and relevant legitimate third-party records.

Step 4: Use platform feedback mechanisms

Report the inaccurate answer through the platform's available feedback or correction process.

Step 5: Retest

Repeat the original prompt under comparable conditions.

Step 6: Escalate serious harm

For materially damaging claims, consider legal or reputational advice appropriate to the jurisdiction.

Do not assume that one correction will immediately change every model or platform.

Evidence: Plausible operational procedure; no guaranteed correction timeline.

12. Verification of the three widely circulated claims
    12.1 Claim: Statistics, quotations or citations improve GEO visibility by 30–40%
    Original source

Aggarwal et al., GEO: Generative Engine Optimization, KDD 2024.

The paper introduced GEO-Bench and evaluated several content-modification techniques.

Method

The researchers modified source content and measured its prominence in generated responses.

The evaluation used specialized visibility measures rather than commercial outcomes such as conversions or organic traffic.

Sample and context

The paper describes a large benchmark of queries across multiple domains.

Its experiments included a controlled generative-engine environment and additional evaluation involving Perplexity.

The study predates many subsequent changes to commercial AI search products.

Language and market

The direct evidence should be treated as predominantly English-language experimental research.

It does not establish multilingual replication across the world's major writing systems.

Judgment

Supported within the original experimental setting.

Not confirmed as a universal 30–40% improvement in citations, traffic or revenue.

The toolkit should retain the principle of providing accurate evidence, but should not promise a fixed visibility uplift.

12.2 Claim: Wikipedia accounts for approximately 48% of ChatGPT citations, and Reddit for 47% of Perplexity citations
Traceable origin

The figures appear in secondary reporting of Profound citation-source analyses and later compilations.

The crucial distinction is that approximately 47.9% and 46.7% refer to concentration within a restricted group of leading source domains, not necessarily all citations.

Secondary analyses report much smaller corresponding shares when all citations form the denominator.

Methodological problem

Consider two different statistics:

Statistic A

Wikipedia represents 48% of citations among the ten most-cited domains.

Statistic B

Wikipedia represents 48% of every citation issued by ChatGPT.

These statements are not equivalent.

The first can be true while the second is false.

Additional limitations
The underlying datasets are vendor-produced.
Platform behavior changes.
Citation shares depend on prompt selection.
Source domains can be counted by URL, answer or occurrence.
Results may be dominated by English-language or US prompts.
The exact underlying country and language breakdown was not sufficiently verified here.
Judgment

The figures should not be used as shares of all citations.

Their use as universal platform benchmarks is unsupported.

For toolkit purposes, calculate source-domain distributions from the organization's own relevant prompt set.

12.3 Claim: Product-related content accounts for 46–70% of AI citations
Original source

The figure traces to an XFunnel study reported in April 2025.

The study reportedly analyzed approximately 768,000 citations over 12 weeks across AI search platforms.

Search Engine Journal reported the findings on 14 April 2025.

What counted as product content?

The category was broad.

It included material such as:

Product specifications
Vendor information
Comparisons
“Best of” lists

This is much broader than individual product landing pages.

Reported findings

The study reported substantial differences by funnel stage and B2B versus B2C context.

Product-related sources were particularly prominent in purchase-oriented questions.

Limitations

The publicly available reporting does not establish enough independent methodological transparency to generalize the percentage worldwide.

Important unresolved questions include:

Exact prompt sampling
Language distribution
Country distribution
Industry weighting
Source-category classification reliability
Treatment of duplicate citations
Whether results remain representative in 2026–2027

XFunnel operates commercially in the AI search optimization field.

This creates a potential conflict of interest.

Judgment

Plausible directional finding for product-oriented and commercial prompts.

Not established as a universal 46–70% citation share across all AI answers.

The toolkit should not deprioritize educational articles or non-profit information because of this statistic.

13. Implications for the SEO toolkit
    13.1 Recommended product architecture

The toolkit should retain its existing SEO workflows and add three capabilities:

AI visibility diagnostics
AI-aware content evaluation
Longitudinal AI visibility measurement

The objective is not to create a parallel SEO system.

It is to measure outcomes that conventional SEO tools do not capture.

13.2 Existing strategy workflows to extend
Existing workflow Recommended AI visibility extension Evidence level
Keyword research Generate representative conversational questions and subsidiary information needs Confirmed query fan-out mechanism; plausible workflow
Topic clusters Identify evidence gaps and questions not covered by existing pages Plausible
Keyword-to-URL mapping Add prompt-to-URL and citation-to-URL relationships Confirmed measurement distinction
Rank-tracking selection Evaluate AI answer coverage, markets, languages and repeated sampling Confirmed methodological need
SEO prioritization Include AI citation gaps and factual inaccuracies Plausible
Competitive research Track competing brands, recommendations and cited sources Plausible
Editorial strategy Prioritize original evidence and missing customer questions Confirmed Google guidance; supported GEO experiment
Important design choice

Do not replace keyword research with prompt research.

Use both.

Keywords remain useful for estimating conventional search demand.

Prompts help evaluate conversational discovery and recommendation behavior.

13.3 Existing content workflows to extend
Content workflow Recommended checks
Blog article creation Clear answer, original information, supporting evidence, relevant follow-up questions
Landing-page creation Explicit entity, audience, capabilities, limitations and evidence
Product pages Specifications, compatibility, availability and factual consistency
Comparison pages Fair criteria, verifiable differences, transparent methodology
FAQ pages Genuine questions, accurate answers, no artificial expansion
Press releases Clear factual announcements, names, dates and source information
Content refresh Verify current facts, citation gaps, outdated claims and relevant market changes

Evidence: Confirmed for general quality and accessibility requirements; supported or plausible for incremental AI citation effects.

13.4 Separate workflows worth building
Workflow A: AI visibility audit

Inputs

Organization
Products and services
Target markets
Languages
Competitors
Existing website URLs

Process

Identify relevant platforms.
Construct an initial prompt set.
Run representative tests.
Extract mentions and citations.
Evaluate recommendations.
Identify inaccurate statements.
Inspect crawler and indexing access.
Prioritize gaps.

Outputs

Visibility baseline
Platform comparison
Citation-source inventory
Accuracy report
Priority actions

Evidence: Plausible workflow; built on confirmed measurement distinctions.

Workflow B: Prompt-set selection

Inputs

Keyword clusters
Customer questions
Sales and support information
Funnel stages
Target markets

Outputs

Representative prompts
Topic classification
Funnel classification
Language and location variants
Sampling plan

Evidence: Plausible methodological recommendation.

Workflow C: Citation-gap analysis

Compare:

Important questions
Existing organizational content
AI-cited sources
Competitor citations
Missing or weak evidence

Classify gaps as:

Missing page
Missing fact
Inaccessible content
Weak independent evidence
Entity ambiguity
Market-localization gap
Unknown cause

Do not automatically assume that every missing citation is an on-page optimization problem.

Evidence: Plausible workflow, supported by confirmed retrieval and grounding principles.

Workflow D: Entity accuracy audit

Identify conflicting information about:

Organization name
Product identity
Capabilities
Locations
Pricing
Ownership
Certifications
Availability

This is especially valuable for regulated industries and organizations with multiple brands or markets.

Evidence: Plausible, high practical value.

Workflow E: AI visibility monitoring

Track:

Mention rate
Citation rate
Recommendation rate
Competitor share
Accuracy
Referral traffic
Conversions
Source changes

Preserve historical observations.

Evidence: Confirmed measurement distinctions; plausible reporting implementation.

13.5 Compact checklists by page type

These checklists intentionally exclude weakly supported GEO tricks.

Blog article
Clearly answers the principal question.
Contains accurate, useful information.
Adds original value.
Supports important factual claims.
Identifies sources and dates where relevant.
Is accessible to search crawlers.
Is appropriate for the target language and market.
Landing or product page
Clearly identifies the product or service.
Describes intended users and use cases.
States important capabilities accurately.
Explains relevant limitations.
Provides verifiable specifications.
Uses consistent product and organization names.
Is crawlable and indexable where intended.
Comparison page
Uses explicit comparison criteria.
Applies criteria consistently.
Uses current, verifiable information.
Distinguishes facts from opinions.
Discloses relevant commercial relationships.
Avoids unsupported superiority claims.
FAQ page
Questions reflect genuine information needs.
Answers are complete and accurate.
Important qualifications are preserved.
The page does not duplicate large amounts of existing content unnecessarily.
No special FAQ markup is added solely on the assumption that it improves AI citations.
Press release
Contains a substantive announcement.
Identifies the organization and relevant entities clearly.
Provides accurate dates and facts.
Attributes quotations.
Links to relevant supporting information.
Avoids exaggerated or unverifiable claims.

Evidence: Confirmed for general content-quality and technical principles; plausible for AI-specific citation improvement.

13.6 Prioritization matrix
Initiative Expected impact Effort Evidence Priority
Fix blocked search crawlers High when blocking exists Low–Medium Confirmed, platform-specific P0
Fix indexing and accessibility problems High when problems exist Medium Confirmed P0
Correct inaccurate organization and product facts High for trust and accuracy Low–Medium Confirmed quality principle P0
Add first-party AI reporting High diagnostic value Low Confirmed, supported platforms P0
Establish representative prompt set High diagnostic value Medium Plausible P1
Audit important product and service information Medium–High Medium Plausible P1
Identify citation and competitor gaps Medium–High Medium Plausible P1
Improve original evidence and factual specificity Medium Medium Supported P1
Monitor answer accuracy High when reputational risk exists Medium Plausible P1
Build legitimate third-party references Variable Medium–High Plausible P2
Add question headings everywhere Uncertain Medium Plausible P3
Rewrite content to arbitrary GEO word counts Uncertain Medium Speculative Avoid
Create llms.txt solely for citation gains Unproven Low Speculative Experimental only
Add special “AI schema” markup Unproven Medium Speculative Avoid
Mass-produce GEO pages Potentially negative High Confirmed policy risk Avoid
Priority definitions
P0: Foundational or low-cost, high-value actions.
P1: Core AI visibility extension.
P2: Context-dependent investment.
P3: Optional experiment.
Avoid: Insufficient evidence or unacceptable risk.
13.7 Universal versus market-specific rules
Rules suitable for every market
Distinguish mentions, citations and recommendations.
Preserve exact prompts and measurement conditions.
Verify important facts.
Maintain consistent organization and product identities.
Check crawler access.
Separate training and search controls.
Avoid deceptive content.
Do not infer causation from citation correlations.
Measure commercial outcomes separately from visibility.
Rules requiring market adaptation
Platform selection
Prompt language
Prompt phrasing
Local competitors
Relevant directories
Professional communities
Source-language expectations
Regional regulations
Search-engine indexing tools
Content localization
Reporting availability
Rules requiring regular review
Crawler user agents
AI platform availability
Source citation behavior
Webmaster reporting features
API behavior
Citation-source distributions
Prompt-volume products
Model-specific retrieval behavior
llms.txt adoption
Structured-data support
13.8 Recommended implementation roadmap
Phase 1: Foundation, approximately 2–4 weeks

Build:

Platform registry
Crawler-access checks
Entity-information checks
Basic AI referral reporting
Bing AI Performance integration where available
Phase 2: Measurement, approximately 4–6 weeks

Build:

Prompt-set generator
Manual testing templates
Citation extraction
Mention and recommendation classification
Historical measurement storage
Market and language dimensions
Phase 3: Content integration, approximately 4–8 weeks

Extend:

Topic-cluster workflows
Editorial planning
Content refresh
Landing-page review
Comparison-page review
Competitive research
Phase 4: Advanced capabilities

Consider:

API-based repeated testing
Automated source classification
Citation-gap dashboards
Statistical uncertainty reporting
Multilingual source analysis
Automated factual-consistency checks

These timelines are implementation estimates, not externally validated benchmarks.

14. Open questions and limitations
    14.1 Major unresolved research questions
    Causal effects

How much does changing a specific page characteristic actually increase citation probability in a live consumer platform?

Controlled, replicated studies remain limited.

Organic ranking relationships

How do exact-query organic rankings, fan-out rankings and passage-level relevance interact?

The available evidence does not establish a universal model.

Cross-language retrieval

How frequently do platforms translate queries or retrieve foreign-language sources?

This remains insufficiently documented across platforms.

Brand knowledge

How much of a recommendation comes from model training versus live retrieval?

The answer may differ by platform, question and search configuration.

Citation quality

Does appearing as a cited source improve user trust, brand recall or purchase decisions independently of a direct click?

More behavioral research is needed.

Commercial outcomes

How much incremental revenue can be attributed to AI visibility rather than existing brand awareness and other marketing activity?

Current evidence does not justify a universal ROI multiplier.

Technical optimization

Do llms.txt, specific structured-data types or particular content formats produce reproducible citation gains?

Strong cross-platform evidence is lacking.

Regional platforms

How do Baidu, Naver and Yandex AI systems select sources relative to their conventional search results?

Official documentation provides useful starting points, but comparable independent studies remain limited.

14.2 Limitations of this report

Several limitations materially affect the conclusions.

The field changes rapidly. Findings from 2025 may no longer represent 2027 platform behavior.

Vendor research dominates quantitative GEO reporting. Large datasets are useful, but commercial incentives and proprietary sampling methods require caution.

Many studies are observational. They identify associations rather than isolated causal effects.

English-language research remains disproportionately represented. Multilingual findings cannot be assumed from English experiments.

Regional platform transparency differs. Official documentation is more detailed for some systems than others.

Citation metrics are not standardized. Studies may count domains, URLs, answers, appearances or citation events differently.

Consumer applications and APIs are not interchangeable. Automated tests may not reproduce actual consumer experiences.

The evidence does not support a universal GEO checklist of ranking factors. Most reliable recommendations remain grounded in accessibility, information quality, source credibility and measurement.

Some platform-specific details remain unverified. In particular, a complete current Anthropic crawler specification and independently replicated tests of llms.txt citation effects were not established in the reviewed material.

No original live-platform experiment was conducted for this report. Its recommendations synthesize published evidence and documented platform behavior.

15. Final recommendations

For the proposed SEO toolkit, the strongest product decision is to build AI visibility as a diagnostic and measurement extension rather than a separate content-optimization doctrine.

Build permanently
Crawler and indexing diagnostics.
Entity-information consistency checks.
Prompt-to-topic mapping.
Mention, citation and recommendation classification.
Source attribution.
Factual-accuracy checks.
Market and language dimensions.
Historical measurement and uncertainty reporting.
Build as configurable workflows
AI visibility audit.
Prompt-set research.
Citation-gap analysis.
Competitive recommendation monitoring.
Multilingual market analysis.
AI-aware content refresh.
Keep experimental
Format-specific citation optimization.
llms.txt.
Platform-specific content-length recommendations.
Specialized schema intended exclusively for AI citations.
Vendor-derived prompt-volume estimates.
Universal source-platform preferences.
The governing principle

Optimize for accurate discovery, reliable evidence and measurable organizational outcomes, not for speculative shortcuts intended to manipulate language models.

This approach is suitable for small and mid-sized organizations because it builds on existing SEO capabilities, minimizes dependence on paid tools and remains adaptable as AI search platforms evolve.

References

The following bibliography lists the principal sources used in the report. Publication dates refer to the identified source versions where available. Undated or continuously updated documentation is marked accordingly.

Academic and independent research

Aggarwal, P., Murahari, V., Rajpurohit, T., Kalyan, A., Narasimhan, K., & Deshpande, A. (2024). GEO: Generative engine optimization. Proceedings of the 30th ACM SIGKDD Conference on Knowledge Discovery and Data Mining. Association for Computing Machinery. https://doi.org/10.1145/3637528.3671900

Chapekis, A., & Lieb, A. (2025, July 22). Google users are less likely to click on links when an AI summary appears in the results. Pew Research Center. https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/

Lawrie, D., MacAvaney, S., Mayfield, J., Soldaini, L., Yang, E., & Yates, A. (2026). WSDM Cup 2026: Multilingual retrieval. Proceedings of the Nineteenth ACM International Conference on Web Search and Data Mining. https://doi.org/10.1145/3773966.3778021

Lu, Y., et al. (2026). Beyond monolingual deep research: Evaluating agents and retrievers with Cross-Lingual BrowseComp-Plus [Preprint]. arXiv. https://arxiv.org/pdf/2606.15345v2

Sourty, R., Chaffin, A., Moura Junior, P. R., & Chatelain, A. (2026). DenseOn with the LateOn: Fully open dense and late-interaction models for multilingual, long-context, and code search [Preprint]. arXiv. https://arxiv.org/pdf/2607.27178v2

Official platform documentation

Baidu. (2026, December 8). 百度搜索资源平台上线「AI建站搜索助手」 [Launch of the AI website-building search assistant]. https://ziyuan.baidu.com/wiki/3570

Baidu. (n.d.). AI资源提交 [AI resource submission]. https://ziyuan.baidu.com/webopen/

Baidu. (n.d.). 百度搜索资源平台入门进阶优化指南 [Baidu Search Resource Platform optimization guide]. https://ziyuan.baidu.com/doc/

Baidu. (n.d.). AI流量分析 [AI traffic analysis]. https://ziyuan.baidu.com/aiflow/index

Google. (2025, May 21). Top ways to ensure your content performs well in Google's AI experiences on Search. Google Search Central. https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search

Google. (2026, December 2). Google's guide to optimizing for generative AI features on Google Search. Google Search Central. https://developers.google.com/search/docs/fundamentals/ai-optimization-guide

Google. (2026, November 24). Control how your content is used for generative AI at Google. Google Search Central. https://developers.google.com/search/docs/fundamentals/gen-ai-controls

Google. (2026, December 1). Google Search's guidance on using generative AI content on your website. Google Search Central. https://developers.google.com/search/docs/fundamentals/using-gen-ai-content

Google. (n.d.). AI features and your website. Google Search Central. https://developers.google.com/search/docs/appearance/ai-features

Microsoft. (2026, February 10). Introducing AI Performance in Bing Webmaster Tools public preview. Bing Webmaster Blog. https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/

Microsoft. (2026, February 12). Elevating the role of grounding on the AI web. Bing Search Blog. https://blogs.bing.com/search/2026/2/Elevating-the-Role-of-Grounding-on-the-AI-Web/

Microsoft. (2026, May 6). Evolving role of the index: From ranking pages to supporting answers. Bing Search Blog. https://blogs.bing.com/search/2026/5/Evolving-role-of-the-index-From-ranking-pages-to-supporting-answers/

Microsoft. (2026, June 2). Announcing Microsoft Web IQ. Web IQ Blog. https://blogs.bing.com/webiq/2026/6/announcing-microsoft-web-iq/

Microsoft. (2026, June 16). New AI visibility insights in Bing Webmaster Tools: Intents, topics, citation share, compare. Bing Search Blog. https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/

Microsoft. (2026, October 30). Your content, your choice: Clearer preferences for training and grounding. Bing Search Blog. https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/

Naver. (n.d.). 네이버 서치어드바이저 [Naver Search Advisor]. https://searchadvisor.naver.com/

Naver. (n.d.). 수집요청 및 검색제외 [Crawl requests and search exclusion]. https://searchadvisor.naver.com/guide/request-crawl

Naver. (n.d.). 수집 현황 [Crawling status]. https://searchadvisor.naver.com/guide/report-crawl-refine

Naver. (n.d.). 리소스와 링크 관리 [Resource and link management]. https://searchadvisor.naver.com/guide/resource-and-link

OpenAI. (n.d.). Overview of OpenAI crawlers. OpenAI Developers. https://developers.openai.com/api/docs/bots

OpenAI. (n.d.). Searching the web with ChatGPT. OpenAI Help Center. https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt

OpenAI. (n.d.). ChatGPT search for Enterprise and Edu. OpenAI Help Center. https://help.openai.com/en/articles/10093903-chatgpt-search-for-enterprise-and-edu

Perplexity. (2026, November 12). Perplexity crawlers. Perplexity Documentation. https://docs.perplexity.ai/docs/resources/perplexity-crawlers

Perplexity. (2026, December). Overview. Perplexity Documentation. https://docs.perplexity.ai/docs/getting-started/overview

Perplexity. (2026, December). Screen fetched pages for prompt injection. Perplexity Documentation. https://docs.perplexity.ai/docs/cookbook/examples/context-api-prompt-injection/README

Yandex. (n.d.). Как формируются ответы ИИ в Поиске [How AI answers are generated in Search]. Yandex Webmaster. https://yandex.ru/support/webmaster/ru/alice.html

Yandex. (n.d.). О поиске с ИИ [About AI Search]. Yandex Search Help. https://m.yandex.ru/support/search/ru/alice

Industry studies and technical proposals

Ahrefs. (2026, February 4). Update: AI Overviews reduce clicks by 58%. https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/

Ahrefs. (2026, March 2). Update: 38% of AI Overview citations pull from the top 10. https://ahrefs.com/blog/ai-overview-citations-top-10/

Ahrefs. (2026, November 26). AI Overviews cut CTR by 24.4% in France. https://ahrefs.com/blog/ai-overviews-ctr-france/

Howard, J. (2024, September 3; updated 2026). The /llms.txt file. https://llmstxt.org/

Similarweb. (2026, September 3). AI referral traffic by industry: What 770 million monthly visits reveal. https://aisearch.similarweb.com/blog/ai-referral-traffic-by-industry/

Southern, M. G. (2025, April 14). AI search study: Product content makes up 70% of citations. Search Engine Journal. https://www.searchenginejournal.com/ai-search-study-product-content-makes-up-70-of-citations/544390/

Sullivan, L. (2025, April 15). Product content citations dominate AI search: Where do others fall in line? MediaPost. https://www.mediapost.com/publications/article/405070/product-content-citations-dominate-ai-search-whe.html

Research completed: 2 January 2027.

Overall conclusion: The strongest evidence supports extending SEO with AI-specific observation, source analysis, factual-accuracy monitoring and multilingual testing. It does not support treating GEO as a collection of universally proven formatting tricks or platform-specific ranking shortcuts.
