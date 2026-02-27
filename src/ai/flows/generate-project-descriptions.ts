'use server';
/**
 * @fileOverview A Genkit flow for generating polished project descriptions for a portfolio.
 *
 * - generateProjectDescriptions - A function that generates a project description.
 * - GenerateProjectDescriptionsInput - The input type for the generateProjectDescriptions function.
 * - GenerateProjectDescriptionsOutput - The return type for the generateProjectDescriptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionsInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectPurpose: z
    .string()
    .describe('The purpose of the project or the problem it solves.'),
  toolsUsed: z.string().describe('The tools or technologies used in the project.'),
  skillsDemonstrated: z
    .string()
    .describe('The skills demonstrated through the project.'),
  projectLink: z
    .string()
    .optional()
    .describe('An optional link to the project (e.g., GitHub, live site).'),
});
export type GenerateProjectDescriptionsInput = z.infer<
  typeof GenerateProjectDescriptionsInputSchema
>;

const GenerateProjectDescriptionsOutputSchema = z.object({
  description: z
    .string()
    .describe('A polished and impactful description for the project.'),
});
export type GenerateProjectDescriptionsOutput = z.infer<
  typeof GenerateProjectDescriptionsOutputSchema
>;

export async function generateProjectDescriptions(
  input: GenerateProjectDescriptionsInput
): Promise<GenerateProjectDescriptionsOutput> {
  return generateProjectDescriptionsFlow(input);
}

const generateProjectDescriptionsPrompt = ai.definePrompt({
  name: 'generateProjectDescriptionsPrompt',
  input: {schema: GenerateProjectDescriptionsInputSchema},
  output: {schema: GenerateProjectDescriptionsOutputSchema},
  prompt: `You are a professional career branding expert and web content writer. Your task is to create a complete, polished, and impactful description for a professional online web portfolio project.

The tone should be professional, confident, and clear. Use concise paragraphs and bullet points where appropriate.

Here is the project information:

Project Title: {{{projectTitle}}}
Project Purpose / Problem Solved: {{{projectPurpose}}}
Tools or Technologies Used: {{{toolsUsed}}}
Skills Demonstrated: {{{skillsDemonstrated}}}
Project Link: {{{projectLink}}}

Generate a polished project description that highlights:
- The problem solved
- The technologies used
- The skills demonstrated
- The real-world application of the project`,
});

const generateProjectDescriptionsFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionsFlow',
    inputSchema: GenerateProjectDescriptionsInputSchema,
    outputSchema: GenerateProjectDescriptionsOutputSchema,
  },
  async input => {
    const {output} = await generateProjectDescriptionsPrompt(input);
    return output!;
  }
);
