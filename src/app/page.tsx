"use client";

import { useState } from "react";
import { generateText } from "ai";
import { deepseek } from "@ai-sdk/deepseek";

function getDeepSeekClient() {
  return deepseek("deepseek-chat");
}

export default function CivicCommentPage() {
  const [regulationTitle, setRegulationTitle] = useState("");
  const [comments, setComments] = useState("");
  const [numCommenters, setNumCommenters] = useState("");
  const [commentPeriod, setCommentPeriod] = useState("");
  const [jurisdiction, setJurisdiction] = useState("");
  const [keyThemes, setKeyThemes] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comments.trim()) {
      setError("Please provide public comments to analyze.");
      return;
    }
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const { text } = await generateText({
        model: getDeepSeekClient(),
        prompt: `You are an expert public policy analyst specializing in civic engagement and regulatory comment analysis. Analyze the following public comments on a proposed regulation and produce a comprehensive analysis report.

REGULATION/ISSUE TITLE: ${regulationTitle || "Untitled Regulation"}
JURISDICTION & AGENCY: ${jurisdiction || "Federal/General"}
COMMENT PERIOD: ${commentPeriod || "Not specified"}
NUMBER OF COMMENTERS: ${numCommenters || "Not specified"}
KEY THEMES TO INVESTIGATE: ${keyThemes || "Discover independently — do a thorough thematic analysis"}
PUBLIC COMMENTS:
${comments}

Produce a comprehensive public comment analysis report with ALL of the following sections:

## 1. SUMMARY STATISTICS
- Total comments analyzed (estimate if bulk paste)
- Sentiment breakdown: Support / Oppose / Neutral / Mixed (with percentages)
- Comment length distribution (short form letters vs. detailed substantive comments)
- Form letter vs. unique comment identification

## 2. SENTIMENT ANALYSIS
Overall sentiment distribution with brief qualitative description:
- Support: percentage and key themes
- Opposition: percentage and key themes
- Neutral: percentage and key themes
- Mixed: percentage and key themes

## 3. THEME MATRIX
A structured matrix of themes identified:
| Theme | Supporters | Opponents | Neutral | Frequency | Key Arguments |
List all major themes (minimum 5-8) with the proportion of commenters raising each.

## 4. KEY ARGUMENTS BY THEME
For each major theme:
- Arguments in favor
- Arguments against
- Most persuasive points from each side
- Representative quotes (anonymized)

## 5. FORM LETTER DETECTION
- How many appear to be form letters or near-identical submissions
- Which form letters are circulating
- Percentage of total comments that are duplicative
- Impact on representativeness

## 6. OUTLIER ANALYSIS
- Notable individual comments with unique or well-reasoned arguments
- Concerns not captured in typical feedback
- Expert or technical comments
- Unusual demographic or stakeholder perspectives

## 7. STAKEHOLDER MAP
Infer and identify the types of stakeholders commenting:
- Individual citizens vs. organized groups
- Industry stakeholders
- Advocacy organizations
- Technical experts
- Geographic distribution (if inferable)

## 8. POLICY RECOMMENDATION BRIEF
Based on the comment analysis:
- Key concerns the agency should prioritize
- Modifications that would address common objections
- Issues requiring further study or data
- Areas of public consensus

## 9. APPENDIX: THEMES BY COMMENT (SAMPLE)
Sample mapping of themes to individual comments (where comments are long enough to analyze individually)

Be thorough, balanced, and analytical. Do not editorialize — present findings objectively.`,
      });
      setOutput(text);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred generating the report.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] to-[#1a1a2e] text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-white">Civic Engagement & Public Comment Analyzer</h1>
          </div>
          <p className="text-gray-400 text-sm">Transform hundreds of public comments into actionable policy insights — sentiment analysis, theme clustering, key arguments, and stakeholder mapping.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Regulation/Issue Title</label>
              <input type="text" value={regulationTitle} onChange={(e) => setRegulationTitle(e.target.value)} placeholder="e.g., Proposed Rule on Clean Air Act Permits" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Jurisdiction & Agency</label>
              <input type="text" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)} placeholder="e.g., EPA, California ARB, City of Austin" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Number of Commenters (if known)</label>
              <input type="text" value={numCommenters} onChange={(e) => setNumCommenters(e.target.value)} placeholder="e.g., ~500 comments received" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Comment Period Dates</label>
              <input type="text" value={commentPeriod} onChange={(e) => setCommentPeriod(e.target.value)} placeholder="e.g., Jan 15 – March 15, 2024" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Key Themes to Look For (optional)</label>
            <input type="text" value={keyThemes} onChange={(e) => setKeyThemes(e.target.value)} placeholder="e.g., cost concerns, environmental impact, health effects, economic competitiveness" className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">All Public Comments <span className="text-red-400">*</span></label>
            <textarea value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Paste all public comments here. Can be individual comments, form letters, or a mix. The more comments provided, the richer the analysis..." rows={14} className="w-full bg-[#1a1a2e] border border-purple-500/30 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono text-sm" required />
          </div>

          {error && <div className="bg-red-900/20 border border-red-500/40 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}

          <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-800 text-white font-semibold py-3 rounded-lg transition-colors">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Analyzing Public Comments...
              </span>
            ) : "Generate Public Comment Analysis Report"}
          </button>
        </form>

        {output && (
          <div className="bg-[#0f0f1a] border border-purple-500/30 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-purple-300">Public Comment Analysis Report</h2>
              <button onClick={() => navigator.clipboard.writeText(output)} className="text-sm text-purple-400 hover:text-purple-300 border border-purple-500/30 px-3 py-1 rounded-lg transition-colors">Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-sm text-gray-200 font-mono leading-relaxed">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
