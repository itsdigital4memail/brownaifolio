'use server';
/**
 * @fileOverview A Genkit flow for generating a professional "About Me" section for a portfolio.
 *
 * - generateAboutMeContent - A function that handles the generation of the "About Me" content.
 * - GenerateAboutMeContentInput - The input type for the generateAboutMeContent function.
 * - GenerateAboutMeContentOutput - The return type for the generateAboutMeContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAboutMeContentInputSchema = z.object({
  background: z.string().describe('The user\'s current role or focus.'),
  shortTermGoal: z.string().describe('The user\'s short-term professional goal.'),
  longTermGoal: z.string().describe('The user\'s long-term career goal.'),
});
export type GenerateAboutMeContentInput = z.infer<typeof GenerateAboutMeContentInputSchema>;

const GenerateAboutMeContentOutputSchema = z.string().describe('The generated "About Me" section content.');
export type GenerateAboutMeContentOutput = z.infer<typeof GenerateAboutMeContentOutputSchema>;

const prompt = ai.definePrompt({
  name: 'generateAboutMeContentPrompt',
  input: {schema: GenerateAboutMeContentInputSchema},
  output: {schema: GenerateAboutMeContentOutputSchema},
  prompt: `Role:
You are a professional career branding expert, web content writer, and UX designer.

Task:
Create a complete, polished, and compelling "About Me" section for a professional online web portfolio based on the information provided below. The tone should be professional, confident, and clear. Use concise paragraphs and bullet points where appropriate. Assume this content will be published on a personal website.

Instructions:
Write a compelling "About Me" section that introduces who I am, what I’m working toward, and what motivates me professionally.

User Information:

Current role or focus: {{{background}}}
Short-term professional goal: {{{shortTermGoal}}}
Long-term career goal: {{{longTermGoal}}}`,
});

const generateAboutMeContentFlow = ai.defineFlow(
  {
    name: 'generateAboutMeContentFlow',
    inputSchema: GenerateAboutMeContentInputSchema,
    outputSchema: GenerateAboutMeContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function generateAboutMeContent(
  input: GenerateAboutMeContentInput
): Promise<GenerateAboutMeContentOutput> {
  return generateAboutMeContentFlow(input);
}
