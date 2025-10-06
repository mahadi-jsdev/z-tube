import { supabase } from "@/integrations/supabase/client";

// --- Interfaces matching Supabase schema ---

export interface Profile {
  id: string;
  username: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
}

export interface Video {
  id: string;
  channel_id: string;
  title: string;
  description: string | null;
  thumbnail_url: string | null;
  video_url: string;
  views: number;
  duration: string | null;
  category: string | null;
  created_at: string;
  slug: string | null;
  // Joined profile data
  profiles?: {
    username: string | null;
    avatar_url: string | null;
  };
}

export interface Comment {
  id: string;
  video_id: string;
  user_id: string;
  content: string;
  likes: number;
  created_at: string;
  // Joined profile data
  profiles?: {
    username: string | null;
    avatar_url: string | null;
  };
}

export interface Playlist {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  created_at: string;
  // Joined profile data
  profiles?: {
    username: string | null;
    avatar_url: string | null;
  };
  // Add this for the joined playlist_videos
  playlist_videos?: {
    position: number;
    videos: Video; // Assuming 'videos' is the joined video object
  }[];
}

export interface PlaylistVideo {
  playlist_id: string;
  video_id: string;
  position: number;
  // Joined video data
  videos?: Video;
}

// --- Data Fetching Functions ---

export async function getVideos(): Promise<Video[]> {
  const { data, error } = await supabase
    .from('videos')
    .select('*, profiles(username, avatar_url)')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching videos:', error);
    return [];
  }
  return data as Video[];
}

export async function getVideoBySlug(slug: string): Promise<Video | null> {
  const { data, error } = await supabase
    .from('videos')
    .select('*, profiles(username, avatar_url)')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error(`Error fetching video with slug ${slug}:`, error);
    return null;
  }
  return data as Video;
}

export async function getVideoDetails(videoId: string): Promise<{ video: Video | null; comments: Comment[]; relatedVideos: Video[] }> {
  const { data: videoData, error: videoError } = await supabase
    .from('videos')
    .select('*, profiles(username, avatar_url)')
    .eq('id', videoId)
    .single();

  if (videoError) {
    console.error(`Error fetching video details for ID ${videoId}:`, videoError);
    return { video: null, comments: [], relatedVideos: [] };
  }

  const { data: commentsData, error: commentsError } = await supabase
    .from('comments')
    .select('*, profiles(username, avatar_url)')
    .eq('video_id', videoId)
    .order('created_at', { ascending: true });

  if (commentsError) {
    console.error(`Error fetching comments for video ID ${videoId}:`, commentsError);
    // Continue with video data and empty comments
  }

  // For related videos, we'll fetch other videos, excluding the current one
  const { data: relatedVideosData, error: relatedVideosError } = await supabase
    .from('videos')
    .select('*, profiles(username, avatar_url)')
    .neq('id', videoId)
    .limit(6) // Limit related videos
    .order('created_at', { ascending: false });

  if (relatedVideosError) {
    console.error('Error fetching related videos:', relatedVideosError);
    // Continue with video and comments data
  }

  return {
    video: videoData as Video,
    comments: (commentsData || []) as Comment[],
    relatedVideos: (relatedVideosData || []) as Video[],
  };
}

export async function getPlaylists(userId?: string): Promise<Playlist[]> {
  let query = supabase
    .from('playlists')
    .select('*, profiles(username, avatar_url)')
    .order('created_at', { ascending: false });

  if (userId) {
    query = query.eq('user_id', userId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching playlists:', error);
    return [];
  }
  return data as Playlist[];
}

export async function getPlaylistDetails(playlistId: string): Promise<Playlist | null> {
  const { data, error } = await supabase
    .from('playlists')
    .select('*, profiles(username, avatar_url), playlist_videos(position, videos(*))')
    .eq('id', playlistId)
    .single();

  if (error) {
    console.error(`Error fetching playlist details for ID ${playlistId}:`, error);
    return null;
  }
  return data as Playlist;
}

export async function searchVideos(query: string): Promise<Video[]> {
  const { data, error } = await supabase
    .from('videos')
    .select('*, profiles(username, avatar_url)')
    .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
    .order('created_at', { ascending: false });

  if (error) {
    console.error(`Error searching videos for query "${query}":`, error);
    return [];
  }
  return data as Video[];
}

export async function getSubscribedChannels(): Promise<Profile[]> {
  // For now, we'll just fetch a few profiles.
  // In a real app, you'd have a 'subscriptions' table linking users to channels.
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .limit(8); // Fetch a few profiles to simulate subscribed channels

  if (error) {
    console.error('Error fetching subscribed channels:', error);
    return [];
  }
  return data as Profile[];
}

export async function getProfileById(profileId: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', profileId)
    .single();

  if (error) {
    console.error(`Error fetching profile with ID ${profileId}:`, error);
    return null;
  }
  return data as Profile;
}