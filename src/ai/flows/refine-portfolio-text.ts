'use server';
/**
 * @fileOverview A Genkit flow for refining and enhancing textual content for a professional online web portfolio.
 *
 * - refinePortfolioText - A function that refines portfolio text based on clarity, conciseness, tone, and audience.
 * - RefinePortfolioTextInput - The input type for the refinePortfolioText function.
 * - RefinePortfolioTextOutput - The return type for the refinePortfolioText function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RefinePortfolioTextInputSchema = z.object({
  textToRefine: z
    .string()
    .describe('The original textual content to be refined for the portfolio.'),
  targetAudience: z
    .string()
    .describe(
      'A description of the target audience for the portfolio (e.g., employers, clients, collaborators, general audience).'
    ),
  desiredTone: z
    .string()
    .describe(
      'The desired tone for the refined text (e.g., professional, confident, clear, warm, modern).'
    ),
  sectionType: z
    .string()
    .describe(
      'The type of portfolio section the text belongs to (e.g., "About Me", "Work Experience", "Skills", "Education", "Projects", "Contact"). This provides context for refinement.'
    ),
});
export type RefinePortfolioTextInput = z.infer<typeof RefinePortfolioTextInputSchema>;

const RefinePortfolioTextOutputSchema = z.object({
  refinedText: z
    .string()
    .describe(
      'The refined and enhanced textual content, optimized for clarity, conciseness, professional tone, and impact.'
    ),
});
export type RefinePortfolioTextOutput = z.infer<typeof RefinePortfolioTextOutputSchema>;

export async function refinePortfolioText(
  input: RefinePortfolioTextInput
): Promise<RefinePortfolioTextOutput> {
  return refinePortfolioTextFlow(input);
}

const refinePortfolioTextPrompt = ai.definePrompt({
  name: 'refinePortfolioTextPrompt',
  input: { schema: RefinePortfolioTextInputSchema },
  output: { schema: RefinePortfolioTextOutputSchema },
  prompt: `You are a professional career branding expert, web content writer, and UX designer.
Your task is to refine and enhance the provided text for a professional online web portfolio.
Focus on improving clarity, conciseness, and overall impact. Ensure the tone is professional and confident, and that the content is web-ready and optimized for the specified target audience. Incorporate appropriate keywords where beneficial to improve discoverability and relevance.

The content belongs to the '{{{sectionType}}}' section of the portfolio.

Target Audience: {{{targetAudience}}}
Desired Tone: {{{desiredTone}}}

Original Text to Refine:
{{{textToRefine}}}

Please provide only the refined text in your response, formatted as a JSON object matching the following structure:
{"refinedText": "..."}
Without any introductory or concluding remarks.
`,
});

const refinePortfolioTextFlow = ai.defineFlow(
  {
    name: 'refinePortfolioTextFlow',
    inputSchema: RefinePortfolioTextInputSchema,
    outputSchema: RefinePortfolioTextOutputSchema,
  },
  async (input) => {
    const { output } = await refinePortfolioTextPrompt(input);
    if (!output) {
      throw new Error('Failed to refine portfolio text: no output from prompt.');
    }
    return output;
  }
);
