"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { generateAIPlaylist } from '@/app/actions';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Input } from './ui/input';

export default function AiPlaylistButton() {
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState('80s synthwave for a night drive');
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt) {
        toast({ title: 'Error', description: 'Please enter a prompt for your playlist.', variant: 'destructive' });
        return;
    }
    setLoading(true);
    try {
      const newPlaylist = await generateAIPlaylist(prompt);
      toast({
        title: 'Playlist Generated!',
        description: `Your new playlist "${newPlaylist.name}" is ready.`,
      });
      // In a real app, we would add this playlist to the user's library.
      // For this demo, we just show a toast.
    } catch (error) {
      toast({
        title: 'Generation Failed',
        description: 'Could not generate a playlist at this time.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg py-7 px-8 rounded-full">
            <Wand2 className="mr-3 h-6 w-6" />
            Create with AI
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Create a playlist with AI</AlertDialogTitle>
          <AlertDialogDescription>
            Describe the kind of music or vibe you're looking for, and our AI will create a personalized playlist for you.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Input 
            placeholder="e.g., Upbeat indie rock for a road trip" 
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
        />
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleGenerate} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
            Generate
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
