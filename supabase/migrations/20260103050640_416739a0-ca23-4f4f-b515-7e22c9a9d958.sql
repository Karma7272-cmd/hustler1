-- Add logo_url column to startups table
ALTER TABLE public.startups
ADD COLUMN logo_url text NULL;

-- Create storage bucket for startup logos
INSERT INTO storage.buckets (id, name, public)
VALUES ('startup-logos', 'startup-logos', true);

-- Allow anyone to view startup logos
CREATE POLICY "Anyone can view startup logos"
ON storage.objects
FOR SELECT
USING (bucket_id = 'startup-logos');

-- Allow authenticated users to upload their own startup logos
CREATE POLICY "Users can upload startup logos"
ON storage.objects
FOR INSERT
WITH CHECK (bucket_id = 'startup-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to update their own logos
CREATE POLICY "Users can update their startup logos"
ON storage.objects
FOR UPDATE
USING (bucket_id = 'startup-logos' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to delete their own logos
CREATE POLICY "Users can delete their startup logos"
ON storage.objects
FOR DELETE
USING (bucket_id = 'startup-logos' AND auth.uid()::text = (storage.foldername(name))[1]);