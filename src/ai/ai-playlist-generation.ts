'use server';

/**
 * @fileOverview An AI-powered playlist generation flow.
 *
 * - generatePlaylist - A function that generates a personalized playlist based on user listening history and preferences.
 * - GeneratePlaylistInput - The input type for the generatePlaylist function.
 * - GeneratePlaylistOutput - The return type for the generatePlaylist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePlaylistInputSchema = z.object({
  listeningHistory: z
    .string()
    .describe('A detailed history of the user listening habits.'),
  preferences: z
    .string()
    .describe('The user preferences for music, including genres, artists, and mood.'),
});
export type GeneratePlaylistInput = z.infer<typeof GeneratePlaylistInputSchema>;

const GeneratePlaylistOutputSchema = z.object({
  playlistName: z.string().describe('The name of the generated playlist.'),
  trackList: z.array(
    z.object({
      title: z.string().describe('The title of the track.'),
      artist: z.string().describe('The artist of the track.'),
      album: z.string().describe('The album of the track.'),
    })
  ).describe('A list of tracks in the generated playlist.'),
  description: z.string().describe('The description of the playlist.'),
});
export type GeneratePlaylistOutput = z.infer<typeof GeneratePlaylistOutputSchema>;

export async function generatePlaylist(input: GeneratePlaylistInput): Promise<GeneratePlaylistOutput> {
  return generatePlaylistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePlaylistPrompt',
  input: {schema: GeneratePlaylistInputSchema},
  output: {schema: GeneratePlaylistOutputSchema},
  prompt: `You are a playlist generation expert. You are given the listening history and preferences of a user, and you will generate a personalized playlist for them.

Listening History: {{{listeningHistory}}}
Preferences: {{{preferences}}}

Create a playlist with a relevant name, a list of tracks with title, artist and album. The playlist should consist of at least 10 tracks.
Also provide a short description of the playlist.

Output the playlist in JSON format.
`,
});

const generatePlaylistFlow = ai.defineFlow(
  {
    name: 'generatePlaylistFlow',
    inputSchema: GeneratePlaylistInputSchema,
    outputSchema: GeneratePlaylistOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
